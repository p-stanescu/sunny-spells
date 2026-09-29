locals {
  frontend_origin     = "https://${cloudflare_pages_project.sunny_spells_frontend.subdomain}"
  api_worker_base_url = "${var.api_origin}/sunny-spells"
}
