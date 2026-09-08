provider "cloudflare" {
  # CLOUDFLARE_API_TOKEN: deployment token used by this Terraform provider to
  # manage resources in cloudflare_account_id. Supplied through the environment.
  # The existing R2 bucket requires Account > Workers R2 Storage > Edit.
  # Worker and Pages resources, when added, also require Workers Scripts > Edit
  # and Cloudflare Pages > Edit respectively, scoped to the intended account.
  # If a Cloudflare resource refresh, plan, or apply reports an authentication
  # or permission error, check this token's expiry, account scope, and permissions.
  # This is not the Global API Key or either R2 S3 signing credential, and must
  # never be passed to the frontend or used as a Worker runtime credential.
}

# Reuse CLOUDFLARE_API_TOKEN via TF_VAR_cloudflare_api_token.
provider "restful" {
  base_url = "https://api.cloudflare.com/client/v4"
  security = {
    http = {
      token = { token = var.cloudflare_api_token }
    }
  }
}
