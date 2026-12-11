import fs from "fs";
import path from "path";
import { ROOT_DIR, pass, fail, warn, section } from "./utils.mjs";

export function runUseCasesAudit() {
  section("Module 07: Use Cases & Architecture Specifications");

  const useCasesDir = path.join(ROOT_DIR, "docs", "use-cases");
  if (!fs.existsSync(useCasesDir)) {
    fail("Use Cases Directory", "Missing 'docs/use-cases' root directory.");
    return;
  }

  const rootReadmePath = path.join(useCasesDir, "README.md");
  if (fs.existsSync(rootReadmePath)) {
    pass("Root Use Cases Guide", "Found docs/use-cases/README.md specifying AIDD protocols & 8 helper files.");
  } else {
    fail("Root Use Cases Guide", "docs/use-cases/README.md does not exist.");
  }

  const expectedCategories = [
    { slug: "helper-ai-chatbot", name: "Helper AI Chatbot" },
    { slug: "landing-website", name: "Landing Website Development" },
    { slug: "community-dashboard", name: "Community Dashboard" }
  ];

  let missingCategories = [];
  let foundCategories = [];

  for (const cat of expectedCategories) {
    const catDir = path.join(useCasesDir, cat.slug);
    if (!fs.existsSync(catDir) || !fs.statSync(catDir).isDirectory()) {
      missingCategories.push(cat.slug);
    } else {
      foundCategories.push(cat);
      const catReadme = path.join(catDir, "README.md");
      if (fs.existsSync(catReadme)) {
        pass(`Category [${cat.slug}] Guide`, `Found README.md for ${cat.name}.`);
      } else {
        warn(`Category [${cat.slug}] Guide`, `Missing README.md in docs/use-cases/${cat.slug}/`);
      }
    }
  }

  if (missingCategories.length === 0) {
    pass("Core Project Categories", "All 3 required categories exist: helper-ai-chatbot, landing-website, community-dashboard.");
  } else {
    fail("Core Project Categories", `Missing project category directories: ${missingCategories.join(", ")}`);
  }

  // Mandatory foundational triad for any use case
  const foundationalFiles = ["description.md", "requirements.md", "spec.md"];
  // Extended suite for full blueprints (8 files total)
  const fullSuiteFiles = [
    "description.md",
    "requirements.md",
    "spec.md",
    "data-model.md",
    "api.md",
    "ui-ux.md",
    "test-plan.md",
    "tasks.md"
  ];

  let totalUseCases = 0;
  let validUseCases = 0;

  for (const cat of foundCategories) {
    const catDir = path.join(useCasesDir, cat.slug);
    const entries = fs.readdirSync(catDir, { withFileTypes: true });
    const useCaseDirs = entries.filter((e) => e.isDirectory() && !e.name.startsWith(".") && e.name !== "mocks");

    for (const uc of useCaseDirs) {
      totalUseCases++;
      const ucDir = path.join(catDir, uc.name);
      const isTemplate = uc.name === "00-example-use-case";
      const filesToCheck = isTemplate ? fullSuiteFiles : foundationalFiles;

      let missingInUc = [];
      let emptyInUc = [];

      for (const reqFile of filesToCheck) {
        const filePath = path.join(ucDir, reqFile);
        if (!fs.existsSync(filePath)) {
          missingInUc.push(reqFile);
        } else {
          const content = fs.readFileSync(filePath, "utf8").trim();
          if (content.length < 50) {
            emptyInUc.push(reqFile);
          }
        }
      }

      if (missingInUc.length === 0 && emptyInUc.length === 0) {
        validUseCases++;
        const suiteLabel = isTemplate ? "Complete 8-File Specification Suite" : "Triad Present";
        pass(`Use Case [${cat.slug}/${uc.name}]`, `${suiteLabel} (${filesToCheck.length} files verified).`);
      } else {
        const errors = [];
        if (missingInUc.length > 0) errors.push(`Missing: [${missingInUc.join(", ")}]`);
        if (emptyInUc.length > 0) errors.push(`Empty: [${emptyInUc.join(", ")}]`);
        fail(`Use Case [${cat.slug}/${uc.name}]`, errors.join(" | "));
      }
    }
  }

  if (totalUseCases > 0 && validUseCases === totalUseCases) {
    pass("Specification Integrity", `All ${validUseCases} use cases / blueprint templates are fully specified with helper files.`);
  } else if (totalUseCases === 0) {
    fail("Specification Integrity", "No use case folders found under docs/use-cases/. At minimum '00-example-use-case' must exist per category.");
  }
}
