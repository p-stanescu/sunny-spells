terraform {
  # GitLab project/state endpoints and credentials come from TF_HTTP_* variables.
  # TF_HTTP_USERNAME: GitLab username used for HTTP backend authentication.
  # TF_HTTP_PASSWORD: GitLab access token used to read/write Terraform state and
  # acquire/release its lock in the dedicated sunny-spells Terraform-state project.
  # For the selected fine-grained token, grant Terraform State Create, Read, and
  # Lock permissions to that project. It does not authenticate to Cloudflare.
  # For authentication/permission errors during init, state reads/writes, or lock
  # operations, check token expiry, project access, username, and TF_HTTP_ADDRESS.
  # Keep the token in the environment; never put its value in this backend block.
  backend "http" {
    lock_method    = "POST"
    unlock_method  = "DELETE"
    retry_wait_min = 5
  }
}
