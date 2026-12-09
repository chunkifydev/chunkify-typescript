// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { PagePromise, PaginatedResults, type PaginatedResultsParams } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class UploadLinks extends APIResource {
  /**
   * Create an upload link for the Project. Visitors of the allowed websites can then
   * upload videos through it without an API token, and each upload creates an Asset
   * with the Project's settings.
   *
   * @example
   * ```ts
   * const uploadLink = await client.uploadLinks.create({
   *   allowed_origins: ['x'],
   *   name: 'x',
   * });
   * ```
   */
  create(body: UploadLinkCreateParams, options?: RequestOptions): APIPromise<UploadLink> {
    return (
      this._client.post('/upload-links', {
        body,
        ...options,
        __security: { projectAccessTokenAuth: true },
      }) as APIPromise<{ data: UploadLink }>
    )._thenUnwrap((obj) => obj.data);
  }

  /**
   * Retrieve an upload link with its limits and the number of uploads it has
   * started.
   *
   * @example
   * ```ts
   * const uploadLink = await client.uploadLinks.retrieve(
   *   'uploadLinkId',
   * );
   * ```
   */
  retrieve(uploadLinkID: string, options?: RequestOptions): APIPromise<UploadLink> {
    return (
      this._client.get(path`/upload-links/${uploadLinkID}`, {
        ...options,
        __security: { projectAccessTokenAuth: true },
      }) as APIPromise<{ data: UploadLink }>
    )._thenUnwrap((obj) => obj.data);
  }

  /**
   * Update an upload link's settings. Changes apply to new uploads; uploads already
   * started are not affected.
   *
   * @example
   * ```ts
   * await client.uploadLinks.update('uploadLinkId');
   * ```
   */
  update(uploadLinkID: string, body: UploadLinkUpdateParams, options?: RequestOptions): APIPromise<void> {
    return this._client.patch(path`/upload-links/${uploadLinkID}`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
      __security: { projectAccessTokenAuth: true },
    });
  }

  /**
   * List the upload links in the Project, newest first.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const uploadLink of client.uploadLinks.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: UploadLinkListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<UploadLinksPaginatedResults, UploadLink> {
    return this._client.getAPIList('/upload-links', PaginatedResults<UploadLink>, {
      query,
      ...options,
      __security: { projectAccessTokenAuth: true },
    });
  }

  /**
   * Delete an upload link. Its URL stops accepting uploads immediately. Assets and
   * Uploads already created through it are kept.
   *
   * @example
   * ```ts
   * await client.uploadLinks.delete('uploadLinkId');
   * ```
   */
  delete(uploadLinkID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/upload-links/${uploadLinkID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
      __security: { projectAccessTokenAuth: true },
    });
  }
}

export type UploadLinksPaginatedResults = PaginatedResults<UploadLink>;

/**
 * A public link that lets visitors of your website upload videos to the Project
 * without an API token. Each upload creates an Asset within the link's limits.
 */
export interface UploadLink {
  /**
   * Unique upload link ID. The public upload URL ends with this ID.
   */
  id: string;

  /**
   * Origins of the websites that can use the upload link, such as
   * https://example.com.
   */
  allowed_origins: Array<string>;

  /**
   * When the upload link was created.
   */
  created_at: string;

  /**
   * Whether the upload link accepts new uploads.
   */
  enabled: boolean;

  /**
   * When the upload link stops accepting uploads, or null if it does not expire.
   */
  expires_at: string | null;

  /**
   * Whether Assets created through the link start with public playback off.
   */
  hold_for_review: boolean;

  /**
   * Longest accepted video, in seconds, or null when there is no duration limit.
   */
  max_duration_seconds: number | null;

  /**
   * Largest accepted file, in bytes, or null when only the plan's file size limit
   * applies.
   */
  max_file_size_bytes: number | null;

  /**
   * Total uploads accepted over the link's lifetime, or null when there is no total
   * limit.
   */
  max_uploads: number | null;

  /**
   * Label of the upload link.
   */
  name: string;

  /**
   * When the upload link was last updated.
   */
  updated_at: string;

  /**
   * Number of uploads started through the link since it was created.
   */
  uploads_count: number;

  /**
   * Uploads accepted in any 24-hour period.
   */
  uploads_per_day: number;

  /**
   * Uploads accepted in any one-hour period.
   */
  uploads_per_hour: number;
}

export interface UploadLinkCreateParams {
  /**
   * AllowedOrigins specifies the websites that can use the upload link, as origins
   * such as https://example.com. Provide 1 to 20 origins, without a path. Each
   * subdomain and port is a separate origin. Origins must use HTTPS, except
   * localhost. Requests from other websites are refused. This limits reuse of the
   * link and is not an access control.
   */
  allowed_origins: Array<string>;

  /**
   * Name specifies a label for the upload link, shown in the dashboard. Use 1 to 128
   * characters.
   */
  name: string;

  /**
   * Enabled specifies whether the upload link accepts new uploads. Defaults to true.
   */
  enabled?: boolean;

  /**
   * ExpiresAt specifies when the upload link stops accepting uploads. Omit for a
   * link that does not expire.
   */
  expires_at?: string;

  /**
   * HoldForReview specifies whether Assets created through the link start with
   * public playback off, so their embed does not play until you turn public playback
   * on. Defaults to false.
   */
  hold_for_review?: boolean;

  /**
   * MaxDurationSeconds specifies the longest video the upload link accepts, in
   * seconds. The duration is checked when the upload completes; a longer video fails
   * the upload and no Asset is created.
   */
  max_duration_seconds?: number;

  /**
   * MaxFileSizeBytes specifies the largest file the upload link accepts, in bytes.
   * Defaults to the plan's file size limit, which always applies.
   */
  max_file_size_bytes?: number;

  /**
   * MaxUploads specifies the total number of uploads the link accepts over its
   * lifetime. Omit for no total limit.
   */
  max_uploads?: number;

  /**
   * UploadsPerDay specifies how many uploads the link accepts in any 24-hour period.
   * Accepts 1 to 100000. Defaults to 50.
   */
  uploads_per_day?: number;

  /**
   * UploadsPerHour specifies how many uploads the link accepts in any one-hour
   * period. Accepts 1 to 10000. Defaults to 10.
   */
  uploads_per_hour?: number;
}

export interface UploadLinkUpdateParams {
  /**
   * AllowedOrigins specifies the websites that can use the upload link, as origins
   * such as https://example.com. Provide 1 to 20 origins, without a path. Each
   * subdomain and port is a separate origin. Origins must use HTTPS, except
   * localhost. Requests from other websites are refused. This limits reuse of the
   * link and is not an access control.
   */
  allowed_origins?: Array<string>;

  /**
   * Enabled specifies whether the upload link accepts new uploads.
   */
  enabled?: boolean;

  /**
   * ExpiresAt specifies when the upload link stops accepting uploads. Set null to
   * remove the expiry.
   */
  expires_at?: string | null;

  /**
   * HoldForReview specifies whether Assets created through the link start with
   * public playback off, so their embed does not play until you turn public playback
   * on. Changing it does not affect Assets already created.
   */
  hold_for_review?: boolean;

  /**
   * MaxDurationSeconds specifies the longest video the upload link accepts, in
   * seconds. The duration is checked when the upload completes; a longer video fails
   * the upload and no Asset is created. Set null to remove the limit.
   */
  max_duration_seconds?: number | null;

  /**
   * MaxFileSizeBytes specifies the largest file the upload link accepts, in bytes.
   * Defaults to the plan's file size limit, which always applies. Set null to remove
   * the limit.
   */
  max_file_size_bytes?: number | null;

  /**
   * MaxUploads specifies the total number of uploads the link accepts over its
   * lifetime. Set null to remove the limit.
   */
  max_uploads?: number | null;

  /**
   * Name specifies a label for the upload link, shown in the dashboard. Use 1 to 128
   * characters.
   */
  name?: string;

  /**
   * UploadsPerDay specifies how many uploads the link accepts in any 24-hour period.
   * Accepts 1 to 100000.
   */
  uploads_per_day?: number;

  /**
   * UploadsPerHour specifies how many uploads the link accepts in any one-hour
   * period. Accepts 1 to 10000.
   */
  uploads_per_hour?: number;
}

export interface UploadLinkListParams extends PaginatedResultsParams {}

export declare namespace UploadLinks {
  export {
    type UploadLink as UploadLink,
    type UploadLinksPaginatedResults as UploadLinksPaginatedResults,
    type UploadLinkCreateParams as UploadLinkCreateParams,
    type UploadLinkUpdateParams as UploadLinkUpdateParams,
    type UploadLinkListParams as UploadLinkListParams,
  };
}
