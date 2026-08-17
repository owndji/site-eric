export type ContactEmail = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactEmailResult = {
  delivered: boolean;
  provider: "brevo" | "resend" | "preview";
};

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#039;",
      '"': "&quot;"
    };

    return entities[character] ?? character;
  });
}

function buildHtml(input: ContactEmail) {
  return `
    <h1>Nouvelle demande depuis le site</h1>
    <p><strong>Nom :</strong> ${escapeHtml(input.name)}</p>
    <p><strong>E-mail :</strong> ${escapeHtml(input.email)}</p>
    <p><strong>Objet :</strong> ${escapeHtml(input.subject)}</p>
    <p><strong>Message :</strong></p>
    <p>${escapeHtml(input.message).replace(/\n/g, "<br>")}</p>
  `;
}

function getEmailSettings() {
  const from = process.env.EMAIL_FROM;
  const to = process.env.EMAIL_TO;

  if (!from || !to) {
    throw new Error("email_addresses_not_configured");
  }

  return { from, to };
}

async function sendWithBrevo(input: ContactEmail): Promise<ContactEmailResult> {
  const apiKey = process.env.BREVO_API_KEY;
  const { from, to } = getEmailSettings();

  if (!apiKey) {
    throw new Error("brevo_key_not_configured");
  }

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": apiKey,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      sender: { email: from, name: "Site - formulaire de contact" },
      to: [{ email: to }],
      replyTo: { email: input.email, name: input.name },
      subject: `[Site] ${input.subject}`,
      htmlContent: buildHtml(input)
    })
  });

  if (!response.ok) {
    throw new Error(`brevo_delivery_failed_${response.status}`);
  }

  return { delivered: true, provider: "brevo" };
}

async function sendWithResend(input: ContactEmail): Promise<ContactEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const { from, to } = getEmailSettings();

  if (!apiKey) {
    throw new Error("resend_key_not_configured");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: input.email,
      subject: `[Site] ${input.subject}`,
      html: buildHtml(input)
    })
  });

  if (!response.ok) {
    throw new Error(`resend_delivery_failed_${response.status}`);
  }

  return { delivered: true, provider: "resend" };
}

export async function sendContactEmail(input: ContactEmail): Promise<ContactEmailResult> {
  const provider = process.env.EMAIL_PROVIDER?.toLowerCase();

  if (provider === "brevo") {
    return sendWithBrevo(input);
  }

  if (provider === "resend") {
    return sendWithResend(input);
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("email_provider_not_configured");
  }

  console.info("Contact form validated in preview mode", {
    subjectLength: input.subject.length,
    messageLength: input.message.length
  });

  return { delivered: false, provider: "preview" };
}
