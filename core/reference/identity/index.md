# Identity

> The identity contracts of Skribly ID: users, organisations, workspaces, memberships, invitations, sessions, tokens and their claims.

Generated from the contracts of `@skribly/core` at the tag `v0.3.0` by `scripts/core-reference.mjs`; do not edit by hand.

The identity contracts of Skribly ID: users, organisations, workspaces, memberships, invitations, sessions, tokens and their claims.

## Accept an invitation

`https://core.skribly.pl/schemas/identity/accept-invitation-input.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `code` | string | yes |

## Access token claims (RFC 9068)

`https://core.skribly.pl/schemas/identity/access-token-claims.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `iss` | string (uri) | yes |
| `sub` | string | yes |
| `aud` | string or array of string | yes |
| `exp` | number | yes |
| `iat` | number | yes |
| `jti` | string | yes |
| `client_id` | string | yes |
| `scope` | string | no |
| `auth_time` | number | no |
| `acr` | string | no |
| `amr` | array of string | no |
| `nbf` | number | no |
| `cnf` | object | no |
| `authorization_details` | array of object | no |
| `act` | `actor-claim` | no |
| `org` | string | no |
| `projects` | array of string | no |

## Actor claim (RFC 8693 act)

`https://core.skribly.pl/schemas/identity/actor-claim.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `sub` | string | yes |
| `iss` | string (uri) | no |
| `act` | `actor-claim` | no |

## Actor

`https://core.skribly.pl/schemas/identity/actor.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `type` | one of `user`, `agent`, `app` | yes |
| `id` | string | yes |
| `name` | string | no |

## Audit query

`https://core.skribly.pl/schemas/identity/audit-query.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `limit` | integer | no |
| `cursor` | string | no |
| `filter[actor]` | string | no |
| `filter[actorType]` | one of `user`, `token`, `app`, `system`, `agent` | no |
| `filter[app]` | string | no |
| `filter[action]` | string | no |
| `filter[time][gte]` | string (date-time) | no |
| `filter[time][lt]` | string (date-time) | no |

## Change a member role

`https://core.skribly.pl/schemas/identity/change-member-role-input.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `role` | one of `admin`, `member`, `viewer` | yes |

## Create an invitation

`https://core.skribly.pl/schemas/identity/create-invitation-input.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `email` | string (email) | yes |
| `role` | one of `admin`, `member`, `viewer` | yes |

## Create a workspace

`https://core.skribly.pl/schemas/identity/create-workspace-input.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `slug` | string | yes |
| `name` | string | yes |

## WebAuthn credential record

`https://core.skribly.pl/schemas/identity/credential-record.v1.json`

WebAuthn Level 3 credential record. attestationObject and attestationClientDataJSON come together.

| Field | Type | Required |
| --- | --- | --- |
| `type` | `"public-key"` | yes |
| `id` | string | yes |
| `publicKey` | string | yes |
| `signCount` | integer | yes |
| `transports` | array of string | yes |
| `uvInitialized` | boolean | yes |
| `backupEligible` | boolean | yes |
| `backupState` | boolean | yes |
| `attestationObject` | string | no |
| `attestationClientDataJSON` | string | no |

## OpenID Provider metadata

`https://core.skribly.pl/schemas/identity/discovery-metadata.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `issuer` | string (uri) | yes |
| `authorization_endpoint` | string (uri) | yes |
| `token_endpoint` | string (uri) | yes |
| `jwks_uri` | string (uri) | yes |
| `response_types_supported` | array of string | yes |
| `subject_types_supported` | array of string | yes |
| `id_token_signing_alg_values_supported` | array of string | yes |
| `userinfo_endpoint` | string (uri) | no |
| `registration_endpoint` | string (uri) | no |
| `end_session_endpoint` | string (uri) | no |
| `revocation_endpoint` | string (uri) | no |
| `introspection_endpoint` | string (uri) | no |
| `pushed_authorization_request_endpoint` | string (uri) | no |
| `device_authorization_endpoint` | string (uri) | no |
| `scopes_supported` | array of string | no |
| `claims_supported` | array of string | no |
| `grant_types_supported` | array of string | no |
| `response_modes_supported` | array of string | no |
| `acr_values_supported` | array of string | no |
| `code_challenge_methods_supported` | array of string | no |
| `token_endpoint_auth_methods_supported` | array of string | no |
| `token_endpoint_auth_signing_alg_values_supported` | array of string | no |
| `userinfo_signing_alg_values_supported` | array of string | no |
| `request_object_signing_alg_values_supported` | array of string | no |
| `dpop_signing_alg_values_supported` | array of string | no |
| `ui_locales_supported` | array of string | no |
| `claims_parameter_supported` | boolean | no |
| `request_parameter_supported` | boolean | no |
| `request_uri_parameter_supported` | boolean | no |
| `require_pushed_authorization_requests` | boolean | no |
| `authorization_response_iss_parameter_supported` | boolean | no |
| `backchannel_logout_supported` | boolean | no |
| `backchannel_logout_session_supported` | boolean | no |
| `client_id_metadata_document_supported` | boolean | no |
| `service_documentation` | string (uri) | no |
| `op_policy_uri` | string (uri) | no |
| `op_tos_uri` | string (uri) | no |

## ID token claims

`https://core.skribly.pl/schemas/identity/id-token-claims.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `sub` | string | yes |
| `name` | string | no |
| `given_name` | string | no |
| `family_name` | string | no |
| `middle_name` | string | no |
| `nickname` | string | no |
| `preferred_username` | string | no |
| `profile` | string (uri) | no |
| `picture` | string (uri) | no |
| `website` | string (uri) | no |
| `email` | string | no |
| `email_verified` | boolean | no |
| `gender` | string | no |
| `birthdate` | string | no |
| `zoneinfo` | string | no |
| `locale` | string | no |
| `phone_number` | string | no |
| `phone_number_verified` | boolean | no |
| `address` | object | no |
| `updated_at` | number | no |
| `iss` | string (uri) | yes |
| `aud` | string or array of string | yes |
| `exp` | number | yes |
| `iat` | number | yes |
| `auth_time` | number | no |
| `nonce` | string | no |
| `acr` | string | no |
| `amr` | array of string | no |
| `azp` | string | no |
| `at_hash` | string | no |
| `c_hash` | string | no |
| `s_hash` | string | no |
| `sid` | string | no |

## Installation token claims

`https://core.skribly.pl/schemas/identity/installation-token-claims.v1.json`

An access token of an installation. exp minus iat is at most 3600 seconds.

| Field | Type | Required |
| --- | --- | --- |
| `iss` | string (uri) | yes |
| `sub` | string | yes |
| `aud` | string or array of string | yes |
| `exp` | number | yes |
| `iat` | number | yes |
| `jti` | string | yes |
| `client_id` | string | yes |
| `scope` | string | yes |
| `auth_time` | number | no |
| `acr` | string | no |
| `amr` | array of string | no |
| `nbf` | number | no |
| `cnf` | object | no |
| `authorization_details` | array of object | no |
| `act` | `actor-claim` | no |
| `org` | string | yes |
| `projects` | array of string | yes |

## Installation token record

`https://core.skribly.pl/schemas/identity/installation-token-record.v1.json`

An issued installation token without its value; id is its jti. expiresAt lies after issuedAt and at most one hour (3600 seconds) after it.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `organisationId` | string | yes |
| `installationId` | string | yes |
| `appId` | string | yes |
| `subject` | string | yes |
| `scopes` | array of string | yes |
| `projects` | array of string | yes |
| `issuedAt` | string (date-time) | yes |
| `expiresAt` | string (date-time) | yes |
| `lastUsedAt` | string (date-time) or null | yes |
| `revokedAt` | string (date-time) or null | yes |

## Installation

`https://core.skribly.pl/schemas/identity/installation.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `organisationId` | string | yes |
| `appId` | string | yes |
| `clientId` | string | yes |
| `subject` | string | yes |
| `installedBy` | string | yes |
| `scopes` | array of string | yes |
| `projects` | array of string | yes |
| `createdAt` | string (date-time) | yes |
| `revokedAt` | string (date-time) or null | yes |

## Invitation

`https://core.skribly.pl/schemas/identity/invitation.v1.json`

expiresAt lies after createdAt and at most 15 minutes (900 seconds) after it.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `organisationId` | string | yes |
| `email` | string (email) | yes |
| `role` | one of `admin`, `member`, `viewer` | yes |
| `invitedBy` | string | yes |
| `status` | one of `pending`, `accepted`, `revoked`, `expired` | yes |
| `createdAt` | string (date-time) | yes |
| `expiresAt` | string (date-time) | yes |
| `acceptedAt` | string (date-time) or null | yes |
| `revokedAt` | string (date-time) or null | yes |

## Organisation membership

`https://core.skribly.pl/schemas/identity/membership.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `userId` | string | yes |
| `organisationId` | string | yes |
| `role` | one of `owner`, `admin`, `member`, `viewer` | yes |
| `createdAt` | string (date-time) | yes |

## Organisation member

`https://core.skribly.pl/schemas/identity/organisation-member.v1.json`

email and name are null for an account the directory of Skribly ID does not find.

| Field | Type | Required |
| --- | --- | --- |
| `userId` | string | yes |
| `organisationId` | string | yes |
| `email` | string (email) or null | yes |
| `name` | string or null | yes |
| `role` | one of `owner`, `admin`, `member`, `viewer` | yes |
| `twoFactor` | boolean | yes |
| `joinedAt` | string (date-time) | yes |

## Organisation

`https://core.skribly.pl/schemas/identity/organisation.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `slug` | string | yes |
| `name` | string | yes |
| `createdAt` | string (date-time) | yes |

## Passkey

`https://core.skribly.pl/schemas/identity/passkey.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `userId` | string | yes |
| `name` | string | yes |
| `credential` | `credential-record` | yes |
| `createdAt` | string (date-time) | yes |
| `lastUsedAt` | string (date-time) or null | yes |

## Personal token

`https://core.skribly.pl/schemas/identity/personal-token.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `userId` | string | yes |
| `organisationId` | string or null | yes |
| `name` | string | yes |
| `scopes` | array of string | yes |
| `prefix` | string | no |
| `createdAt` | string (date-time) | yes |
| `expiresAt` | string (date-time) or null | yes |
| `lastUsedAt` | string (date-time) or null | yes |

## Project membership

`https://core.skribly.pl/schemas/identity/project-membership.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `userId` | string | yes |
| `organisationId` | string | yes |
| `workspaceId` | string | yes |
| `projectId` | string | yes |
| `role` | one of `admin`, `member`, `viewer` | yes |
| `createdAt` | string (date-time) | yes |

## Protected resource metadata (RFC 9728)

`https://core.skribly.pl/schemas/identity/protected-resource-metadata.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `resource` | string (uri) | yes |
| `authorization_servers` | array of string (uri) | no |
| `jwks_uri` | string (uri) | no |
| `scopes_supported` | array of string | no |
| `bearer_methods_supported` | array of string | no |
| `resource_signing_alg_values_supported` | array of string | no |
| `resource_name` | string | no |
| `resource_documentation` | string (uri) | no |
| `resource_policy_uri` | string (uri) | no |
| `resource_tos_uri` | string (uri) | no |
| `tls_client_certificate_bound_access_tokens` | boolean | no |
| `authorization_details_types_supported` | array of string | no |
| `dpop_signing_alg_values_supported` | array of string | no |
| `dpop_bound_access_tokens_required` | boolean | no |

## Register a project

`https://core.skribly.pl/schemas/identity/register-project-input.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `workspaceId` | string | yes |
| `appId` | string | yes |
| `projectId` | string | no |

## Registered project

`https://core.skribly.pl/schemas/identity/registered-project.v1.json`

A project of an app registered in a workspace of the organisation; the app holds its data.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `organisationId` | string | yes |
| `workspaceId` | string | yes |
| `appId` | string | yes |
| `createdAt` | string (date-time) | yes |

## SCIM Group

`https://core.skribly.pl/schemas/identity/scim-group.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `schemas` | array of string | yes |
| `id` | string | yes |
| `externalId` | string | no |
| `displayName` | string | yes |
| `members` | array of object | no |
| `meta` | object | no |
| `https://core.skribly.pl/scim/extension/organisation/1.0` | object | no |

## SCIM User

`https://core.skribly.pl/schemas/identity/scim-user.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `schemas` | array of string | yes |
| `id` | string | yes |
| `externalId` | string | no |
| `userName` | string | yes |
| `name` | object | no |
| `displayName` | string | no |
| `nickName` | string | no |
| `profileUrl` | string (uri) | no |
| `title` | string | no |
| `userType` | string | no |
| `preferredLanguage` | string | no |
| `locale` | string | no |
| `timezone` | string | no |
| `active` | boolean | no |
| `emails` | array of object | no |
| `photos` | array of object | no |
| `groups` | array of object | no |
| `meta` | object | no |

## Session

`https://core.skribly.pl/schemas/identity/session.v1.json`

A sign-in session of the account, without its cookie. current marks the session of the request.

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `userId` | string | yes |
| `current` | boolean | yes |
| `createdAt` | string (date-time) | yes |
| `lastActiveAt` | string (date-time) | yes |
| `expiresAt` | string (date-time) | yes |
| `userAgent` | string or null | yes |
| `ipAddress` | string (ipv4) or string (ipv6) or null | yes |

## OpenID standard claims

`https://core.skribly.pl/schemas/identity/standard-claims.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `sub` | string | yes |
| `name` | string | no |
| `given_name` | string | no |
| `family_name` | string | no |
| `middle_name` | string | no |
| `nickname` | string | no |
| `preferred_username` | string | no |
| `profile` | string (uri) | no |
| `picture` | string (uri) | no |
| `website` | string (uri) | no |
| `email` | string | no |
| `email_verified` | boolean | no |
| `gender` | string | no |
| `birthdate` | string | no |
| `zoneinfo` | string | no |
| `locale` | string | no |
| `phone_number` | string | no |
| `phone_number_verified` | boolean | no |
| `address` | object | no |
| `updated_at` | number | no |

## User

`https://core.skribly.pl/schemas/identity/user.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `email` | string (email) | yes |
| `name` | string | yes |
| `locale` | string | no |
| `avatarUrl` | string (uri) or null | no |
| `createdAt` | string (date-time) | yes |

## Workspace membership

`https://core.skribly.pl/schemas/identity/workspace-membership.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `userId` | string | yes |
| `organisationId` | string | yes |
| `workspaceId` | string | yes |
| `role` | one of `admin`, `member`, `viewer` | yes |
| `createdAt` | string (date-time) | yes |

## Workspace

`https://core.skribly.pl/schemas/identity/workspace.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `organisationId` | string | yes |
| `slug` | string | yes |
| `name` | string | yes |
| `createdAt` | string (date-time) | yes |
