# Tożsamość

> Kontrakty tożsamości Skribly ID: użytkownicy, organizacje, obszary robocze, członkostwa, zaproszenia, sesje, tokeny i ich roszczenia.

Wygenerowane z kontraktów `@skribly/core` w tagu `v0.3.0` przez `scripts/core-reference.mjs`; nie edytuj ręcznie. Nazwy pól, tytuły schematów i tabele katalogu są po angielsku, tak jak w kontraktach.

Kontrakty tożsamości Skribly ID: użytkownicy, organizacje, obszary robocze, członkostwa, zaproszenia, sesje, tokeny i ich roszczenia.

## Accept an invitation

`https://core.skribly.pl/schemas/identity/accept-invitation-input.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `code` | string | tak |

## Access token claims (RFC 9068)

`https://core.skribly.pl/schemas/identity/access-token-claims.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `iss` | string (uri) | tak |
| `sub` | string | tak |
| `aud` | string lub tablica string | tak |
| `exp` | number | tak |
| `iat` | number | tak |
| `jti` | string | tak |
| `client_id` | string | tak |
| `scope` | string | nie |
| `auth_time` | number | nie |
| `acr` | string | nie |
| `amr` | tablica string | nie |
| `nbf` | number | nie |
| `cnf` | object | nie |
| `authorization_details` | tablica object | nie |
| `act` | `actor-claim` | nie |
| `org` | string | nie |
| `projects` | tablica string | nie |

## Actor claim (RFC 8693 act)

`https://core.skribly.pl/schemas/identity/actor-claim.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `sub` | string | tak |
| `iss` | string (uri) | nie |
| `act` | `actor-claim` | nie |

## Actor

`https://core.skribly.pl/schemas/identity/actor.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `type` | jedna z wartości `user`, `agent`, `app` | tak |
| `id` | string | tak |
| `name` | string | nie |

## Audit query

`https://core.skribly.pl/schemas/identity/audit-query.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `limit` | integer | nie |
| `cursor` | string | nie |
| `filter[actor]` | string | nie |
| `filter[actorType]` | jedna z wartości `user`, `token`, `app`, `system`, `agent` | nie |
| `filter[app]` | string | nie |
| `filter[action]` | string | nie |
| `filter[time][gte]` | string (date-time) | nie |
| `filter[time][lt]` | string (date-time) | nie |

## Change a member role

`https://core.skribly.pl/schemas/identity/change-member-role-input.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `role` | jedna z wartości `admin`, `member`, `viewer` | tak |

## Create an invitation

`https://core.skribly.pl/schemas/identity/create-invitation-input.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `email` | string (email) | tak |
| `role` | jedna z wartości `admin`, `member`, `viewer` | tak |

## Create a workspace

`https://core.skribly.pl/schemas/identity/create-workspace-input.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `slug` | string | tak |
| `name` | string | tak |

## WebAuthn credential record

`https://core.skribly.pl/schemas/identity/credential-record.v1.json`

WebAuthn Level 3 credential record. attestationObject and attestationClientDataJSON come together.

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `type` | `"public-key"` | tak |
| `id` | string | tak |
| `publicKey` | string | tak |
| `signCount` | integer | tak |
| `transports` | tablica string | tak |
| `uvInitialized` | boolean | tak |
| `backupEligible` | boolean | tak |
| `backupState` | boolean | tak |
| `attestationObject` | string | nie |
| `attestationClientDataJSON` | string | nie |

## OpenID Provider metadata

`https://core.skribly.pl/schemas/identity/discovery-metadata.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `issuer` | string (uri) | tak |
| `authorization_endpoint` | string (uri) | tak |
| `token_endpoint` | string (uri) | tak |
| `jwks_uri` | string (uri) | tak |
| `response_types_supported` | tablica string | tak |
| `subject_types_supported` | tablica string | tak |
| `id_token_signing_alg_values_supported` | tablica string | tak |
| `userinfo_endpoint` | string (uri) | nie |
| `registration_endpoint` | string (uri) | nie |
| `end_session_endpoint` | string (uri) | nie |
| `revocation_endpoint` | string (uri) | nie |
| `introspection_endpoint` | string (uri) | nie |
| `pushed_authorization_request_endpoint` | string (uri) | nie |
| `device_authorization_endpoint` | string (uri) | nie |
| `scopes_supported` | tablica string | nie |
| `claims_supported` | tablica string | nie |
| `grant_types_supported` | tablica string | nie |
| `response_modes_supported` | tablica string | nie |
| `acr_values_supported` | tablica string | nie |
| `code_challenge_methods_supported` | tablica string | nie |
| `token_endpoint_auth_methods_supported` | tablica string | nie |
| `token_endpoint_auth_signing_alg_values_supported` | tablica string | nie |
| `userinfo_signing_alg_values_supported` | tablica string | nie |
| `request_object_signing_alg_values_supported` | tablica string | nie |
| `dpop_signing_alg_values_supported` | tablica string | nie |
| `ui_locales_supported` | tablica string | nie |
| `claims_parameter_supported` | boolean | nie |
| `request_parameter_supported` | boolean | nie |
| `request_uri_parameter_supported` | boolean | nie |
| `require_pushed_authorization_requests` | boolean | nie |
| `authorization_response_iss_parameter_supported` | boolean | nie |
| `backchannel_logout_supported` | boolean | nie |
| `backchannel_logout_session_supported` | boolean | nie |
| `client_id_metadata_document_supported` | boolean | nie |
| `service_documentation` | string (uri) | nie |
| `op_policy_uri` | string (uri) | nie |
| `op_tos_uri` | string (uri) | nie |

## ID token claims

`https://core.skribly.pl/schemas/identity/id-token-claims.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `sub` | string | tak |
| `name` | string | nie |
| `given_name` | string | nie |
| `family_name` | string | nie |
| `middle_name` | string | nie |
| `nickname` | string | nie |
| `preferred_username` | string | nie |
| `profile` | string (uri) | nie |
| `picture` | string (uri) | nie |
| `website` | string (uri) | nie |
| `email` | string | nie |
| `email_verified` | boolean | nie |
| `gender` | string | nie |
| `birthdate` | string | nie |
| `zoneinfo` | string | nie |
| `locale` | string | nie |
| `phone_number` | string | nie |
| `phone_number_verified` | boolean | nie |
| `address` | object | nie |
| `updated_at` | number | nie |
| `iss` | string (uri) | tak |
| `aud` | string lub tablica string | tak |
| `exp` | number | tak |
| `iat` | number | tak |
| `auth_time` | number | nie |
| `nonce` | string | nie |
| `acr` | string | nie |
| `amr` | tablica string | nie |
| `azp` | string | nie |
| `at_hash` | string | nie |
| `c_hash` | string | nie |
| `s_hash` | string | nie |
| `sid` | string | nie |

## Installation token claims

`https://core.skribly.pl/schemas/identity/installation-token-claims.v1.json`

An access token of an installation. exp minus iat is at most 3600 seconds.

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `iss` | string (uri) | tak |
| `sub` | string | tak |
| `aud` | string lub tablica string | tak |
| `exp` | number | tak |
| `iat` | number | tak |
| `jti` | string | tak |
| `client_id` | string | tak |
| `scope` | string | tak |
| `auth_time` | number | nie |
| `acr` | string | nie |
| `amr` | tablica string | nie |
| `nbf` | number | nie |
| `cnf` | object | nie |
| `authorization_details` | tablica object | nie |
| `act` | `actor-claim` | nie |
| `org` | string | tak |
| `projects` | tablica string | tak |

## Installation token record

`https://core.skribly.pl/schemas/identity/installation-token-record.v1.json`

An issued installation token without its value; id is its jti. expiresAt lies after issuedAt and at most one hour (3600 seconds) after it.

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `organisationId` | string | tak |
| `installationId` | string | tak |
| `appId` | string | tak |
| `subject` | string | tak |
| `scopes` | tablica string | tak |
| `projects` | tablica string | tak |
| `issuedAt` | string (date-time) | tak |
| `expiresAt` | string (date-time) | tak |
| `lastUsedAt` | string (date-time) lub null | tak |
| `revokedAt` | string (date-time) lub null | tak |

## Installation

`https://core.skribly.pl/schemas/identity/installation.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `organisationId` | string | tak |
| `appId` | string | tak |
| `clientId` | string | tak |
| `subject` | string | tak |
| `installedBy` | string | tak |
| `scopes` | tablica string | tak |
| `projects` | tablica string | tak |
| `createdAt` | string (date-time) | tak |
| `revokedAt` | string (date-time) lub null | tak |

## Invitation

`https://core.skribly.pl/schemas/identity/invitation.v1.json`

expiresAt lies after createdAt and at most 15 minutes (900 seconds) after it.

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `organisationId` | string | tak |
| `email` | string (email) | tak |
| `role` | jedna z wartości `admin`, `member`, `viewer` | tak |
| `invitedBy` | string | tak |
| `status` | jedna z wartości `pending`, `accepted`, `revoked`, `expired` | tak |
| `createdAt` | string (date-time) | tak |
| `expiresAt` | string (date-time) | tak |
| `acceptedAt` | string (date-time) lub null | tak |
| `revokedAt` | string (date-time) lub null | tak |

## Organisation membership

`https://core.skribly.pl/schemas/identity/membership.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `userId` | string | tak |
| `organisationId` | string | tak |
| `role` | jedna z wartości `owner`, `admin`, `member`, `viewer` | tak |
| `createdAt` | string (date-time) | tak |

## Organisation member

`https://core.skribly.pl/schemas/identity/organisation-member.v1.json`

email and name are null for an account the directory of Skribly ID does not find.

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `userId` | string | tak |
| `organisationId` | string | tak |
| `email` | string (email) lub null | tak |
| `name` | string lub null | tak |
| `role` | jedna z wartości `owner`, `admin`, `member`, `viewer` | tak |
| `twoFactor` | boolean | tak |
| `joinedAt` | string (date-time) | tak |

## Organisation

`https://core.skribly.pl/schemas/identity/organisation.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `slug` | string | tak |
| `name` | string | tak |
| `createdAt` | string (date-time) | tak |

## Passkey

`https://core.skribly.pl/schemas/identity/passkey.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `userId` | string | tak |
| `name` | string | tak |
| `credential` | `credential-record` | tak |
| `createdAt` | string (date-time) | tak |
| `lastUsedAt` | string (date-time) lub null | tak |

## Personal token

`https://core.skribly.pl/schemas/identity/personal-token.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `userId` | string | tak |
| `organisationId` | string lub null | tak |
| `name` | string | tak |
| `scopes` | tablica string | tak |
| `prefix` | string | nie |
| `createdAt` | string (date-time) | tak |
| `expiresAt` | string (date-time) lub null | tak |
| `lastUsedAt` | string (date-time) lub null | tak |

## Project membership

`https://core.skribly.pl/schemas/identity/project-membership.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `userId` | string | tak |
| `organisationId` | string | tak |
| `workspaceId` | string | tak |
| `projectId` | string | tak |
| `role` | jedna z wartości `admin`, `member`, `viewer` | tak |
| `createdAt` | string (date-time) | tak |

## Protected resource metadata (RFC 9728)

`https://core.skribly.pl/schemas/identity/protected-resource-metadata.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `resource` | string (uri) | tak |
| `authorization_servers` | tablica string (uri) | nie |
| `jwks_uri` | string (uri) | nie |
| `scopes_supported` | tablica string | nie |
| `bearer_methods_supported` | tablica string | nie |
| `resource_signing_alg_values_supported` | tablica string | nie |
| `resource_name` | string | nie |
| `resource_documentation` | string (uri) | nie |
| `resource_policy_uri` | string (uri) | nie |
| `resource_tos_uri` | string (uri) | nie |
| `tls_client_certificate_bound_access_tokens` | boolean | nie |
| `authorization_details_types_supported` | tablica string | nie |
| `dpop_signing_alg_values_supported` | tablica string | nie |
| `dpop_bound_access_tokens_required` | boolean | nie |

## Register a project

`https://core.skribly.pl/schemas/identity/register-project-input.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `workspaceId` | string | tak |
| `appId` | string | tak |
| `projectId` | string | nie |

## Registered project

`https://core.skribly.pl/schemas/identity/registered-project.v1.json`

A project of an app registered in a workspace of the organisation; the app holds its data.

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `organisationId` | string | tak |
| `workspaceId` | string | tak |
| `appId` | string | tak |
| `createdAt` | string (date-time) | tak |

## SCIM Group

`https://core.skribly.pl/schemas/identity/scim-group.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `schemas` | tablica string | tak |
| `id` | string | tak |
| `externalId` | string | nie |
| `displayName` | string | tak |
| `members` | tablica object | nie |
| `meta` | object | nie |
| `https://core.skribly.pl/scim/extension/organisation/1.0` | object | nie |

## SCIM User

`https://core.skribly.pl/schemas/identity/scim-user.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `schemas` | tablica string | tak |
| `id` | string | tak |
| `externalId` | string | nie |
| `userName` | string | tak |
| `name` | object | nie |
| `displayName` | string | nie |
| `nickName` | string | nie |
| `profileUrl` | string (uri) | nie |
| `title` | string | nie |
| `userType` | string | nie |
| `preferredLanguage` | string | nie |
| `locale` | string | nie |
| `timezone` | string | nie |
| `active` | boolean | nie |
| `emails` | tablica object | nie |
| `photos` | tablica object | nie |
| `groups` | tablica object | nie |
| `meta` | object | nie |

## Session

`https://core.skribly.pl/schemas/identity/session.v1.json`

A sign-in session of the account, without its cookie. current marks the session of the request.

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `userId` | string | tak |
| `current` | boolean | tak |
| `createdAt` | string (date-time) | tak |
| `lastActiveAt` | string (date-time) | tak |
| `expiresAt` | string (date-time) | tak |
| `userAgent` | string lub null | tak |
| `ipAddress` | string (ipv4) lub string (ipv6) lub null | tak |

## OpenID standard claims

`https://core.skribly.pl/schemas/identity/standard-claims.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `sub` | string | tak |
| `name` | string | nie |
| `given_name` | string | nie |
| `family_name` | string | nie |
| `middle_name` | string | nie |
| `nickname` | string | nie |
| `preferred_username` | string | nie |
| `profile` | string (uri) | nie |
| `picture` | string (uri) | nie |
| `website` | string (uri) | nie |
| `email` | string | nie |
| `email_verified` | boolean | nie |
| `gender` | string | nie |
| `birthdate` | string | nie |
| `zoneinfo` | string | nie |
| `locale` | string | nie |
| `phone_number` | string | nie |
| `phone_number_verified` | boolean | nie |
| `address` | object | nie |
| `updated_at` | number | nie |

## User

`https://core.skribly.pl/schemas/identity/user.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `email` | string (email) | tak |
| `name` | string | tak |
| `locale` | string | nie |
| `avatarUrl` | string (uri) lub null | nie |
| `createdAt` | string (date-time) | tak |

## Workspace membership

`https://core.skribly.pl/schemas/identity/workspace-membership.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `userId` | string | tak |
| `organisationId` | string | tak |
| `workspaceId` | string | tak |
| `role` | jedna z wartości `admin`, `member`, `viewer` | tak |
| `createdAt` | string (date-time) | tak |

## Workspace

`https://core.skribly.pl/schemas/identity/workspace.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `organisationId` | string | tak |
| `slug` | string | tak |
| `name` | string | tak |
| `createdAt` | string (date-time) | tak |
