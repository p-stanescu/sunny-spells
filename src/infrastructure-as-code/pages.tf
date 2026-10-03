locals {
  frontend_origin = "https://${cloudflare_pages_project.sunny_spells_frontend.subdomain}"
}

# Source is omitted because assets are built and uploaded locally - will change to use pipelines in the future
resource "cloudflare_pages_project" "sunny_spells_frontend" {
  account_id        = var.cloudflare_account_id
  name              = var.pages_project_name
  production_branch = "main"
}

moved {
  from = cloudflare_pages_project.frontend
  to   = cloudflare_pages_project.sunny_spells_frontend
}
