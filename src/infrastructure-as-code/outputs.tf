# Cloudflare Pages frontend project outputs
output "frontend_deployment" {
  description = "Public settings for building and uploading the frontend to cloudflare Pages"
  value = {
    account_id          = var.cloudflare_account_id
    pages_project_name  = cloudflare_pages_project.sunny_spells_frontend.name
    frontend_origin     = local.frontend_origin
    api_worker_base_url = local.api_worker_base_url
  }
}
