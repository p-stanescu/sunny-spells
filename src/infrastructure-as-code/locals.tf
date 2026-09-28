locals {
  frontend_origin = "https://${cloudflare_pages_project.frontend.subdomain}"
  api_base_url    = "${var.api_origin}/sunny-spells"
}
