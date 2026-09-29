# Application outputs
output "application_name" {
  description = "The application managed by this Terraform state."
  value       = "sunny-spells"
}

# R2 weather-data bucket outputs
output "weather_data_bucket_name" {
  description = "The R2 bucket used by the weather-data workers."
  value       = cloudflare_r2_bucket.weather_data.name
}

# Cloudflare Pages frontend project outputs
output "frontend_origin" {
  description = "Production frontend origin."
  value       = local.frontend_origin
}

output "frontend_deployment" {
  description = "Public settings for building and uploading the frontend."
  value = {
    account_id          = var.cloudflare_account_id
    pages_project_name  = cloudflare_pages_project.sunny_spells_frontend.name
    frontend_origin     = local.frontend_origin
    api_worker_base_url = local.api_worker_base_url
  }
}

output "frontend_build_environment_variables" {
  description = "Public environment variables to set before building the frontend locally."
  # Vite reads this at build time before dist/ is uploaded to Pages.
  value = {
    VITE_API_BASE_URL = local.api_worker_base_url
  }
}

# API Worker outputs
output "api_worker_public_bindings" {
  description = "Public API Worker settings."
  value       = local.api_worker_public_bindings
}

output "api_worker_base_url" {
  description = "API Worker base URL embedded into the frontend build."
  value       = local.api_worker_base_url
}

# Weather-cache Worker outputs
output "weather_cache_cron_schedules" {
  description = "Daily weather-cache trigger in UTC."
  value       = local.weather_cache_cron_schedules
}
