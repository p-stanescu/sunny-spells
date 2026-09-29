locals {
  # Vite reads this at build time on the laptop before uploading dist/ to Pages.
  # A Pages runtime environment variable cannot change an already built bundle.
  frontend_build_environment_variables = {
    VITE_API_BASE_URL = local.api_base_url
  }
}

# Source is omitted because assets are built and uploaded from the laptop.
resource "cloudflare_pages_project" "sunny_spells_frontend" {
  account_id        = var.cloudflare_account_id
  name              = var.pages_project_name
  production_branch = "main"
}

moved {
  from = cloudflare_pages_project.frontend
  to   = cloudflare_pages_project.sunny_spells_frontend
}
