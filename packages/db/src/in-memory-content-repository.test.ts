import { describeContentRepositoryContract } from "./content-repository.contract";
import { InMemoryContentRepository } from "./in-memory-content-repository";

describeContentRepositoryContract("InMemoryContentRepository", (seed) => new InMemoryContentRepository(seed));
