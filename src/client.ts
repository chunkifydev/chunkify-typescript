// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import * as Errors from './core/error';
import * as Pagination from './core/pagination';
import { AbstractPage, type PaginatedResultsParams, PaginatedResultsResponse } from './core/pagination';
import * as Uploads from './core/uploads';
import * as API from './resources/index';
import { APIPromise } from './core/api-promise';
import { Event, EventListParams, Events, EventsPaginatedResults } from './resources/events';
import { FileListParams, Files, JobFile, JobFilesPaginatedResults } from './resources/files';
import {
  MetricAssetsParams,
  MetricStorageParams,
  MetricUsageParams,
  Metrics,
  MetricsAssetCounts,
  MetricsAssetDay,
  MetricsAssetOutputs,
  MetricsAssetSources,
  MetricsAssetStreaming,
  MetricsAssetTimings,
  MetricsAssetValues,
  MetricsAssets,
  MetricsCreditsSpent,
  MetricsStorage,
  MetricsStorageDay,
  MetricsStorageEntry,
  MetricsStorageValues,
  MetricsUsage,
  MetricsUsageAssets,
  MetricsUsageCaptions,
  MetricsUsageDay,
  MetricsUsageEgress,
  MetricsUsageNotifications,
  MetricsUsageSources,
  MetricsUsageStaticRenditions,
  MetricsUsageThumbnails,
  MetricsUsageTranscodings,
  MetricsUsageUploads,
  MetricsUsageValues,
} from './resources/metrics';
import {
  Notification,
  NotificationCreateParams,
  NotificationListParams,
  Notifications,
  NotificationsPaginatedResults,
} from './resources/notifications';
import {
  Source,
  SourceCreateParams,
  SourceCreateStorageParams,
  SourceListParams,
  Sources,
  SourcesPaginatedResults,
} from './resources/sources';
import {
  AwsRegion,
  ChunkifyRegion,
  Storage,
  StorageAws,
  StorageAwsCreateParams,
  StorageChunkify,
  StorageChunkifyCreateParams,
  StorageCloudflare,
  StorageCloudflareCreateParams,
  StorageCreateParams,
  StorageListResponse,
  StorageLocation,
  StorageS3Compatible,
  StorageS3CompatibleCreateParams,
  StorageUpdateParams,
  Storages,
} from './resources/storages';
import {
  Thumbnail,
  ThumbnailCreateParams,
  ThumbnailCreateStorageParams,
  ThumbnailCrop,
  ThumbnailDeleteParams,
  ThumbnailError,
  ThumbnailFile,
  ThumbnailFormat,
  ThumbnailListParams,
  ThumbnailOutput,
  ThumbnailRange,
  ThumbnailRangeParams,
  ThumbnailSample,
  ThumbnailSettings,
  ThumbnailStatus,
  Thumbnails,
  ThumbnailsPaginatedResults,
} from './resources/thumbnails';
import { Token, TokenCreateParams, TokenListResponse, TokenScope, Tokens } from './resources/tokens';
import {
  Transcoding,
  TranscodingCreateFormatParams,
  TranscodingCreateParams,
  TranscodingCreateStorageParams,
  TranscodingDeleteParams,
  TranscodingError,
  TranscodingFile,
  TranscodingFileThumbnail,
  TranscodingFormat,
  TranscodingListParams,
  TranscodingM4aAac,
  TranscodingMP4Av1,
  TranscodingMP4H264,
  TranscodingMP4H265,
  TranscodingProcessingStage,
  TranscodingStatus,
  TranscodingStorage,
  TranscodingWebmVp9,
  Transcodings,
  TranscodingsPaginatedResults,
} from './resources/transcodings';
import {
  UploadLink,
  UploadLinkCreateParams,
  UploadLinkListParams,
  UploadLinkUpdateParams,
  UploadLinks,
  UploadLinksPaginatedResults,
} from './resources/upload-links';
import {
  Upload,
  UploadCompleteParams,
  UploadCompleteResponse,
  UploadCompletion,
  UploadCreateParams,
  UploadCreateStorageParams,
  UploadListParams,
  UploadMultipartPartParams,
  UploadMultipartSession,
  UploadMultipartSignedPart,
  Uploads as UploadsAPIUploads,
  UploadsPaginatedResults,
} from './resources/uploads';
import {
  NotificationPayload,
  NotificationPayloadAsset,
  NotificationPayloadAssetData,
  NotificationPayloadAssetDeleted,
  NotificationPayloadAssetDeletedData,
  NotificationPayloadAssetOutput,
  NotificationPayloadAssetOutputData,
  NotificationPayloadAssetOutputDeleted,
  NotificationPayloadAssetOutputDeletedData,
  NotificationPayloadJobCompleted,
  NotificationPayloadJobCompletedData,
  NotificationPayloadJobCreated,
  NotificationPayloadJobCreatedData,
  NotificationPayloadJobFailed,
  NotificationPayloadJobFailedData,
  NotificationPayloadSourceCreated,
  NotificationPayloadSourceCreatedData,
  NotificationPayloadSourceDeleted,
  NotificationPayloadSourceDeletedData,
  NotificationPayloadThumbnail,
  NotificationPayloadThumbnailData,
  NotificationPayloadTranscoding,
  NotificationPayloadTranscodingData,
  NotificationPayloadUploadCompleted,
  NotificationPayloadUploadCompletedData,
  NotificationPayloadUploadCreated,
  NotificationPayloadUploadCreatedData,
  NotificationPayloadUploadFailed,
  NotificationPayloadUploadFailedData,
  NotificationPayloadWorkflowRun,
  NotificationPayloadWorkflowRunData,
  UnwrapWebhookEvent,
  Webhook,
  WebhookCreateParams,
  WebhookEvent,
  WebhookListResponse,
  WebhookUpdateParams,
  Webhooks,
} from './resources/webhooks';
import {
  Asset,
  AssetActionInput,
  AssetActionResult,
  AssetActionStatus,
  AssetActionType,
  AssetCaption,
  AssetCaptionOutput,
  AssetCaptionOutputCreateParams,
  AssetCaptionOutputParams,
  AssetCreateParams,
  AssetCreateStorageParams,
  AssetDefaults,
  AssetDefaultsMaxResolution,
  AssetDefaultsMinResolution,
  AssetDefaultsParams,
  AssetDeleteParams,
  AssetError,
  AssetListParams,
  AssetOutputStatus,
  AssetPoster,
  AssetRenditionProgress,
  AssetSourceMetadata,
  AssetStaticRendition,
  AssetStaticRenditionCreateParams,
  AssetStaticRenditionOutput,
  AssetStaticRenditionOutputCreateParams,
  AssetStatus,
  AssetThumbnailCreateParams,
  AssetThumbnailOutput,
  AssetThumbnailOutputCreateParams,
  AssetTimelinePreviews,
  AssetTranscript,
  AssetTranscriptContent,
  AssetTranscriptOutput,
  AssetTranscriptOutputCreateParams,
  AssetTranscriptOutputParams,
  AssetTranscriptSegment,
  AssetUnknownOutput,
  AssetUpdateParams,
  Assets,
  AssetsPaginatedResults,
} from './resources/assets/assets';
import {
  HlsAv1,
  HlsH264,
  HlsH265,
  Job,
  JobCreateFormatParams,
  JobCreateParams,
  JobCreateStorageParams,
  JobCreateTranscoderParams,
  JobFormat,
  JobFormatID,
  JobListParams,
  JobStorage,
  JobTranscoder,
  Jobs,
  JobsPaginatedResults,
  Jpg,
  MP4Av1,
  MP4H264,
  MP4H265,
  WebmVp9,
} from './resources/jobs/jobs';
import {
  PlayerAppearance,
  PlayerAppearanceParams,
  PlayerBrand,
  PlayerBrandParams,
  PlayerControl,
  PlayerPalette,
  PlayerPaletteParams,
  PlayerThemeMode,
  PlayerWatermark,
  PlayerWatermarkParams,
  PlayerWatermarkPosition,
  Project,
  ProjectCreateParams,
  ProjectListResponse,
  ProjectUpdateParams,
  Projects,
} from './resources/projects/projects';
import {
  Workflow,
  WorkflowAction,
  WorkflowActionCounts,
  WorkflowActionParams,
  WorkflowCaption,
  WorkflowCaptionAction,
  WorkflowCaptionActionParams,
  WorkflowCaptionParams,
  WorkflowCreateParams,
  WorkflowListParams,
  WorkflowOrigin,
  WorkflowOriginParams,
  WorkflowOutputBinding,
  WorkflowOutputBindingFrom,
  WorkflowOutputBindingParams,
  WorkflowRule,
  WorkflowRuleEvent,
  WorkflowRuleParams,
  WorkflowRunStatus,
  WorkflowStatic,
  WorkflowStaticAction,
  WorkflowStaticActionParams,
  WorkflowStaticParams,
  WorkflowStaticResolution,
  WorkflowThumbnail,
  WorkflowThumbnailAction,
  WorkflowThumbnailActionParams,
  WorkflowThumbnailParams,
  WorkflowThumbnailRange,
  WorkflowThumbnailRangeParams,
  WorkflowTranscript,
  WorkflowTranscriptAction,
  WorkflowTranscriptActionParams,
  WorkflowTranscriptParams,
  WorkflowTranslation,
  WorkflowTranslationAction,
  WorkflowTranslationActionParams,
  WorkflowTranslationLanguageCode,
  WorkflowTranslationParams,
  WorkflowUpdateParams,
  Workflows,
  WorkflowsPaginatedResults,
} from './resources/workflows/workflows';
import { type Fetch } from './internal/builtin-types';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';

export interface ClientOptions {
  /**
   * Defaults to process.env['CHUNKIFY_TOKEN'].
   */
  projectAccessToken?: string | null | undefined;

  /**
   * Defaults to process.env['CHUNKIFY_TEAM_TOKEN'].
   */
  teamAccessToken?: string | null | undefined;

  /**
   * Defaults to process.env['CHUNKIFY_WEBHOOK_SECRET'].
   */
  webhookKey?: string | null | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['CHUNKIFY_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['CHUNKIFY_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;
}

/**
 * API Client for interfacing with the Chunkify API.
 */
export class Chunkify {
  projectAccessToken: string | null;
  teamAccessToken: string | null;
  webhookKey: string | null;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;

  /**
   * API Client for interfacing with the Chunkify API.
   *
   * @param {string | null | undefined} [opts.projectAccessToken=process.env['CHUNKIFY_TOKEN'] ?? null]
   * @param {string | null | undefined} [opts.teamAccessToken=process.env['CHUNKIFY_TEAM_TOKEN'] ?? null]
   * @param {string | null | undefined} [opts.webhookKey=process.env['CHUNKIFY_WEBHOOK_SECRET'] ?? null]
   * @param {string} [opts.baseURL=process.env['CHUNKIFY_BASE_URL'] ?? https://api.chunkify.dev/v1] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({
    baseURL = readEnv('CHUNKIFY_BASE_URL'),
    projectAccessToken = readEnv('CHUNKIFY_TOKEN') ?? null,
    teamAccessToken = readEnv('CHUNKIFY_TEAM_TOKEN') ?? null,
    webhookKey = readEnv('CHUNKIFY_WEBHOOK_SECRET') ?? null,
    ...opts
  }: ClientOptions = {}) {
    const options: ClientOptions = {
      projectAccessToken,
      teamAccessToken,
      webhookKey,
      ...opts,
      baseURL: baseURL || `https://api.chunkify.dev/v1`,
    };

    this.baseURL = options.baseURL!;
    this.timeout = options.timeout ?? Chunkify.DEFAULT_TIMEOUT /* 1 minute */;
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('CHUNKIFY_LOG'), "process.env['CHUNKIFY_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;

    const customHeadersEnv = readEnv('CHUNKIFY_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this._options = options;

    this.projectAccessToken = projectAccessToken;
    this.teamAccessToken = teamAccessToken;
    this.webhookKey = webhookKey;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      baseURL: this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      projectAccessToken: this.projectAccessToken,
      teamAccessToken: this.teamAccessToken,
      webhookKey: this.webhookKey,
      ...options,
    });
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== 'https://api.chunkify.dev/v1';
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    return;
  }

  protected async authHeaders(
    opts: FinalRequestOptions,
    schemes: { projectAccessTokenAuth?: boolean; teamAccessTokenAuth?: boolean },
  ): Promise<NullableHeaders | undefined> {
    return buildHeaders([
      schemes.projectAccessTokenAuth ? await this.projectAccessTokenAuth(opts) : null,
      schemes.teamAccessTokenAuth ? await this.teamAccessTokenAuth(opts) : null,
    ]);
  }

  protected async projectAccessTokenAuth(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    if (this.projectAccessToken == null) {
      return undefined;
    }
    return buildHeaders([{ Authorization: `Bearer ${this.projectAccessToken}` }]);
  }

  protected async teamAccessTokenAuth(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    if (this.teamAccessToken == null) {
      return undefined;
    }
    return buildHeaders([{ Authorization: `Bearer ${this.teamAccessToken}` }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${
      response.ok ? 'succeeded' : 'failed'
    } with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      const shouldRetry = await this.shouldRetry(response);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        await Shims.CancelReadableStream(response.body);
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      const errText = await response.text().catch((err: any) => castToError(err).message);
      const errJSON = safeJSON(errText) as any;
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  getAPIList<Item, PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>>(
    path: string,
    Page: new (...args: any[]) => PageClass,
    opts?: PromiseOrValue<RequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    return this.requestAPIList(
      Page,
      opts && 'then' in opts ?
        opts.then((opts) => ({ method: 'get', path, ...opts }))
      : { method: 'get', path, ...opts },
    );
  }

  requestAPIList<
    Item = unknown,
    PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>,
  >(
    Page: new (...args: ConstructorParameters<typeof Pagination.AbstractPage>) => PageClass,
    options: PromiseOrValue<FinalRequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    const request = this.makeRequest(options, null, undefined);
    return new Pagination.PagePromise<PageClass, Item>(this as any as Chunkify, request, Page);
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async shouldRetry(response: Response): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits.
    if (response.status === 429) return true;

    // Retry internal errors.
    if (response.status >= 500) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    // Note the `retry-after-ms` header may not be standard, but is a good idea and we'd like proactive support for it.
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(timeoutMs)) {
        timeoutMillis = timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader && !timeoutMillis) {
      const timeoutSeconds = parseFloat(retryAfterHeader);
      if (!Number.isNaN(timeoutSeconds)) {
        timeoutMillis = timeoutSeconds * 1000;
      } else {
        timeoutMillis = Date.parse(retryAfterHeader) - Date.now();
      }
    }

    // If the API asks us to wait a certain amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await sleep(timeoutMillis);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 0.5;
    const maxRetryDelay = 8.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
      },
      await this.authHeaders(
        options,
        options.__security ?? { projectAccessTokenAuth: true, teamAccessTokenAuth: true },
      ),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    const { body, headers: rawHeaders } = options;
    if (!body) {
      // A resource method always passes a `body` key when its operation defines a
      // request body, even if the caller omitted an optional body param. Keep the
      // content-type for those, and only elide it for operations with no body at
      // all (e.g. GET/DELETE).
      if (body == null && 'body' in options) {
        return this.#encoder({ body, headers: buildHeaders([rawHeaders]) });
      }
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static Chunkify = this;
  static DEFAULT_TIMEOUT = 60000; // 1 minute

  static ChunkifyError = Errors.ChunkifyError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  /**
   * Automatic video-on-demand Assets and independent H.264 MP4 static renditions.
   */
  assets: API.Assets = new API.Assets(this);
  events: API.Events = new API.Events(this);
  files: API.Files = new API.Files(this);
  jobs: API.Jobs = new API.Jobs(this);
  metrics: API.Metrics = new API.Metrics(this);
  notifications: API.Notifications = new API.Notifications(this);
  projects: API.Projects = new API.Projects(this);
  sources: API.Sources = new API.Sources(this);
  storages: API.Storages = new API.Storages(this);
  thumbnails: API.Thumbnails = new API.Thumbnails(this);
  tokens: API.Tokens = new API.Tokens(this);
  transcodings: API.Transcodings = new API.Transcodings(this);
  uploadLinks: API.UploadLinks = new API.UploadLinks(this);
  uploads: API.Uploads = new API.Uploads(this);
  webhooks: API.Webhooks = new API.Webhooks(this);
  workflows: API.Workflows = new API.Workflows(this);
}

Chunkify.Assets = Assets;
Chunkify.Events = Events;
Chunkify.Files = Files;
Chunkify.Jobs = Jobs;
Chunkify.Metrics = Metrics;
Chunkify.Notifications = Notifications;
Chunkify.Projects = Projects;
Chunkify.Sources = Sources;
Chunkify.Storages = Storages;
Chunkify.Thumbnails = Thumbnails;
Chunkify.Tokens = Tokens;
Chunkify.Transcodings = Transcodings;
Chunkify.UploadLinks = UploadLinks;
Chunkify.Uploads = UploadsAPIUploads;
Chunkify.Webhooks = Webhooks;
Chunkify.Workflows = Workflows;

export declare namespace Chunkify {
  export type RequestOptions = Opts.RequestOptions;

  export import PaginatedResults = Pagination.PaginatedResults;
  export {
    type PaginatedResultsParams as PaginatedResultsParams,
    type PaginatedResultsResponse as PaginatedResultsResponse,
  };

  export {
    Assets as Assets,
    type Asset as Asset,
    type AssetActionInput as AssetActionInput,
    type AssetActionResult as AssetActionResult,
    type AssetActionStatus as AssetActionStatus,
    type AssetActionType as AssetActionType,
    type AssetCaption as AssetCaption,
    type AssetCaptionOutput as AssetCaptionOutput,
    type AssetCaptionOutputCreateParams as AssetCaptionOutputCreateParams,
    type AssetCaptionOutputParams as AssetCaptionOutputParams,
    type AssetCreateStorageParams as AssetCreateStorageParams,
    type AssetDefaults as AssetDefaults,
    type AssetDefaultsMaxResolution as AssetDefaultsMaxResolution,
    type AssetDefaultsMinResolution as AssetDefaultsMinResolution,
    type AssetDefaultsParams as AssetDefaultsParams,
    type AssetError as AssetError,
    type AssetOutputStatus as AssetOutputStatus,
    type AssetPoster as AssetPoster,
    type AssetRenditionProgress as AssetRenditionProgress,
    type AssetSourceMetadata as AssetSourceMetadata,
    type AssetStaticRendition as AssetStaticRendition,
    type AssetStaticRenditionCreateParams as AssetStaticRenditionCreateParams,
    type AssetStaticRenditionOutput as AssetStaticRenditionOutput,
    type AssetStaticRenditionOutputCreateParams as AssetStaticRenditionOutputCreateParams,
    type AssetStatus as AssetStatus,
    type AssetThumbnailCreateParams as AssetThumbnailCreateParams,
    type AssetThumbnailOutput as AssetThumbnailOutput,
    type AssetThumbnailOutputCreateParams as AssetThumbnailOutputCreateParams,
    type AssetTimelinePreviews as AssetTimelinePreviews,
    type AssetTranscript as AssetTranscript,
    type AssetTranscriptContent as AssetTranscriptContent,
    type AssetTranscriptOutput as AssetTranscriptOutput,
    type AssetTranscriptOutputCreateParams as AssetTranscriptOutputCreateParams,
    type AssetTranscriptOutputParams as AssetTranscriptOutputParams,
    type AssetTranscriptSegment as AssetTranscriptSegment,
    type AssetUnknownOutput as AssetUnknownOutput,
    type AssetsPaginatedResults as AssetsPaginatedResults,
    type AssetCreateParams as AssetCreateParams,
    type AssetUpdateParams as AssetUpdateParams,
    type AssetListParams as AssetListParams,
    type AssetDeleteParams as AssetDeleteParams,
  };

  export {
    Events as Events,
    type Event as Event,
    type EventsPaginatedResults as EventsPaginatedResults,
    type EventListParams as EventListParams,
  };

  export {
    Files as Files,
    type JobFile as JobFile,
    type JobFilesPaginatedResults as JobFilesPaginatedResults,
    type FileListParams as FileListParams,
  };

  export {
    Jobs as Jobs,
    type HlsAv1 as HlsAv1,
    type HlsH264 as HlsH264,
    type HlsH265 as HlsH265,
    type Job as Job,
    type JobCreateFormatParams as JobCreateFormatParams,
    type JobCreateStorageParams as JobCreateStorageParams,
    type JobCreateTranscoderParams as JobCreateTranscoderParams,
    type JobFormat as JobFormat,
    type JobFormatID as JobFormatID,
    type JobStorage as JobStorage,
    type JobTranscoder as JobTranscoder,
    type Jpg as Jpg,
    type MP4Av1 as MP4Av1,
    type MP4H264 as MP4H264,
    type MP4H265 as MP4H265,
    type WebmVp9 as WebmVp9,
    type JobsPaginatedResults as JobsPaginatedResults,
    type JobCreateParams as JobCreateParams,
    type JobListParams as JobListParams,
  };

  export {
    Metrics as Metrics,
    type MetricsAssetCounts as MetricsAssetCounts,
    type MetricsAssetDay as MetricsAssetDay,
    type MetricsAssetOutputs as MetricsAssetOutputs,
    type MetricsAssetSources as MetricsAssetSources,
    type MetricsAssetStreaming as MetricsAssetStreaming,
    type MetricsAssetTimings as MetricsAssetTimings,
    type MetricsAssetValues as MetricsAssetValues,
    type MetricsAssets as MetricsAssets,
    type MetricsCreditsSpent as MetricsCreditsSpent,
    type MetricsStorage as MetricsStorage,
    type MetricsStorageDay as MetricsStorageDay,
    type MetricsStorageEntry as MetricsStorageEntry,
    type MetricsStorageValues as MetricsStorageValues,
    type MetricsUsage as MetricsUsage,
    type MetricsUsageAssets as MetricsUsageAssets,
    type MetricsUsageCaptions as MetricsUsageCaptions,
    type MetricsUsageDay as MetricsUsageDay,
    type MetricsUsageEgress as MetricsUsageEgress,
    type MetricsUsageNotifications as MetricsUsageNotifications,
    type MetricsUsageSources as MetricsUsageSources,
    type MetricsUsageStaticRenditions as MetricsUsageStaticRenditions,
    type MetricsUsageThumbnails as MetricsUsageThumbnails,
    type MetricsUsageTranscodings as MetricsUsageTranscodings,
    type MetricsUsageUploads as MetricsUsageUploads,
    type MetricsUsageValues as MetricsUsageValues,
    type MetricAssetsParams as MetricAssetsParams,
    type MetricStorageParams as MetricStorageParams,
    type MetricUsageParams as MetricUsageParams,
  };

  export {
    Notifications as Notifications,
    type Notification as Notification,
    type NotificationsPaginatedResults as NotificationsPaginatedResults,
    type NotificationCreateParams as NotificationCreateParams,
    type NotificationListParams as NotificationListParams,
  };

  export {
    Projects as Projects,
    type PlayerAppearance as PlayerAppearance,
    type PlayerAppearanceParams as PlayerAppearanceParams,
    type PlayerBrand as PlayerBrand,
    type PlayerBrandParams as PlayerBrandParams,
    type PlayerControl as PlayerControl,
    type PlayerPalette as PlayerPalette,
    type PlayerPaletteParams as PlayerPaletteParams,
    type PlayerThemeMode as PlayerThemeMode,
    type PlayerWatermark as PlayerWatermark,
    type PlayerWatermarkParams as PlayerWatermarkParams,
    type PlayerWatermarkPosition as PlayerWatermarkPosition,
    type Project as Project,
    type ProjectListResponse as ProjectListResponse,
    type ProjectCreateParams as ProjectCreateParams,
    type ProjectUpdateParams as ProjectUpdateParams,
  };

  export {
    Sources as Sources,
    type Source as Source,
    type SourceCreateStorageParams as SourceCreateStorageParams,
    type SourcesPaginatedResults as SourcesPaginatedResults,
    type SourceCreateParams as SourceCreateParams,
    type SourceListParams as SourceListParams,
  };

  export {
    Storages as Storages,
    type AwsRegion as AwsRegion,
    type ChunkifyRegion as ChunkifyRegion,
    type Storage as Storage,
    type StorageAws as StorageAws,
    type StorageAwsCreateParams as StorageAwsCreateParams,
    type StorageChunkify as StorageChunkify,
    type StorageChunkifyCreateParams as StorageChunkifyCreateParams,
    type StorageCloudflare as StorageCloudflare,
    type StorageCloudflareCreateParams as StorageCloudflareCreateParams,
    type StorageLocation as StorageLocation,
    type StorageS3Compatible as StorageS3Compatible,
    type StorageS3CompatibleCreateParams as StorageS3CompatibleCreateParams,
    type StorageListResponse as StorageListResponse,
    type StorageCreateParams as StorageCreateParams,
    type StorageUpdateParams as StorageUpdateParams,
  };

  export {
    Thumbnails as Thumbnails,
    type Thumbnail as Thumbnail,
    type ThumbnailCreateStorageParams as ThumbnailCreateStorageParams,
    type ThumbnailCrop as ThumbnailCrop,
    type ThumbnailError as ThumbnailError,
    type ThumbnailFile as ThumbnailFile,
    type ThumbnailFormat as ThumbnailFormat,
    type ThumbnailOutput as ThumbnailOutput,
    type ThumbnailRange as ThumbnailRange,
    type ThumbnailRangeParams as ThumbnailRangeParams,
    type ThumbnailSample as ThumbnailSample,
    type ThumbnailSettings as ThumbnailSettings,
    type ThumbnailStatus as ThumbnailStatus,
    type ThumbnailsPaginatedResults as ThumbnailsPaginatedResults,
    type ThumbnailCreateParams as ThumbnailCreateParams,
    type ThumbnailListParams as ThumbnailListParams,
    type ThumbnailDeleteParams as ThumbnailDeleteParams,
  };

  export {
    Tokens as Tokens,
    type Token as Token,
    type TokenScope as TokenScope,
    type TokenListResponse as TokenListResponse,
    type TokenCreateParams as TokenCreateParams,
  };

  export {
    Transcodings as Transcodings,
    type Transcoding as Transcoding,
    type TranscodingCreateFormatParams as TranscodingCreateFormatParams,
    type TranscodingCreateStorageParams as TranscodingCreateStorageParams,
    type TranscodingError as TranscodingError,
    type TranscodingFile as TranscodingFile,
    type TranscodingFileThumbnail as TranscodingFileThumbnail,
    type TranscodingFormat as TranscodingFormat,
    type TranscodingM4aAac as TranscodingM4aAac,
    type TranscodingMP4Av1 as TranscodingMP4Av1,
    type TranscodingMP4H264 as TranscodingMP4H264,
    type TranscodingMP4H265 as TranscodingMP4H265,
    type TranscodingProcessingStage as TranscodingProcessingStage,
    type TranscodingStatus as TranscodingStatus,
    type TranscodingStorage as TranscodingStorage,
    type TranscodingWebmVp9 as TranscodingWebmVp9,
    type TranscodingsPaginatedResults as TranscodingsPaginatedResults,
    type TranscodingCreateParams as TranscodingCreateParams,
    type TranscodingListParams as TranscodingListParams,
    type TranscodingDeleteParams as TranscodingDeleteParams,
  };

  export {
    UploadLinks as UploadLinks,
    type UploadLink as UploadLink,
    type UploadLinksPaginatedResults as UploadLinksPaginatedResults,
    type UploadLinkCreateParams as UploadLinkCreateParams,
    type UploadLinkUpdateParams as UploadLinkUpdateParams,
    type UploadLinkListParams as UploadLinkListParams,
  };

  export {
    UploadsAPIUploads as Uploads,
    type Upload as Upload,
    type UploadCompletion as UploadCompletion,
    type UploadCreateStorageParams as UploadCreateStorageParams,
    type UploadMultipartPartParams as UploadMultipartPartParams,
    type UploadMultipartSession as UploadMultipartSession,
    type UploadMultipartSignedPart as UploadMultipartSignedPart,
    type UploadCompleteResponse as UploadCompleteResponse,
    type UploadsPaginatedResults as UploadsPaginatedResults,
    type UploadCreateParams as UploadCreateParams,
    type UploadListParams as UploadListParams,
    type UploadCompleteParams as UploadCompleteParams,
  };

  export {
    Webhooks as Webhooks,
    type NotificationPayload as NotificationPayload,
    type NotificationPayloadAsset as NotificationPayloadAsset,
    type NotificationPayloadAssetData as NotificationPayloadAssetData,
    type NotificationPayloadAssetDeleted as NotificationPayloadAssetDeleted,
    type NotificationPayloadAssetDeletedData as NotificationPayloadAssetDeletedData,
    type NotificationPayloadAssetOutput as NotificationPayloadAssetOutput,
    type NotificationPayloadAssetOutputData as NotificationPayloadAssetOutputData,
    type NotificationPayloadAssetOutputDeleted as NotificationPayloadAssetOutputDeleted,
    type NotificationPayloadAssetOutputDeletedData as NotificationPayloadAssetOutputDeletedData,
    type NotificationPayloadJobCompleted as NotificationPayloadJobCompleted,
    type NotificationPayloadJobCompletedData as NotificationPayloadJobCompletedData,
    type NotificationPayloadJobCreated as NotificationPayloadJobCreated,
    type NotificationPayloadJobCreatedData as NotificationPayloadJobCreatedData,
    type NotificationPayloadJobFailed as NotificationPayloadJobFailed,
    type NotificationPayloadJobFailedData as NotificationPayloadJobFailedData,
    type NotificationPayloadSourceCreated as NotificationPayloadSourceCreated,
    type NotificationPayloadSourceCreatedData as NotificationPayloadSourceCreatedData,
    type NotificationPayloadSourceDeleted as NotificationPayloadSourceDeleted,
    type NotificationPayloadSourceDeletedData as NotificationPayloadSourceDeletedData,
    type NotificationPayloadThumbnail as NotificationPayloadThumbnail,
    type NotificationPayloadThumbnailData as NotificationPayloadThumbnailData,
    type NotificationPayloadTranscoding as NotificationPayloadTranscoding,
    type NotificationPayloadTranscodingData as NotificationPayloadTranscodingData,
    type NotificationPayloadUploadCompleted as NotificationPayloadUploadCompleted,
    type NotificationPayloadUploadCompletedData as NotificationPayloadUploadCompletedData,
    type NotificationPayloadUploadCreated as NotificationPayloadUploadCreated,
    type NotificationPayloadUploadCreatedData as NotificationPayloadUploadCreatedData,
    type NotificationPayloadUploadFailed as NotificationPayloadUploadFailed,
    type NotificationPayloadUploadFailedData as NotificationPayloadUploadFailedData,
    type NotificationPayloadWorkflowRun as NotificationPayloadWorkflowRun,
    type NotificationPayloadWorkflowRunData as NotificationPayloadWorkflowRunData,
    type Webhook as Webhook,
    type WebhookEvent as WebhookEvent,
    type WebhookListResponse as WebhookListResponse,
    type UnwrapWebhookEvent as UnwrapWebhookEvent,
    type WebhookCreateParams as WebhookCreateParams,
    type WebhookUpdateParams as WebhookUpdateParams,
  };

  export {
    Workflows as Workflows,
    type Workflow as Workflow,
    type WorkflowAction as WorkflowAction,
    type WorkflowActionCounts as WorkflowActionCounts,
    type WorkflowActionParams as WorkflowActionParams,
    type WorkflowCaption as WorkflowCaption,
    type WorkflowCaptionAction as WorkflowCaptionAction,
    type WorkflowCaptionActionParams as WorkflowCaptionActionParams,
    type WorkflowCaptionParams as WorkflowCaptionParams,
    type WorkflowOrigin as WorkflowOrigin,
    type WorkflowOriginParams as WorkflowOriginParams,
    type WorkflowOutputBinding as WorkflowOutputBinding,
    type WorkflowOutputBindingFrom as WorkflowOutputBindingFrom,
    type WorkflowOutputBindingParams as WorkflowOutputBindingParams,
    type WorkflowRule as WorkflowRule,
    type WorkflowRuleEvent as WorkflowRuleEvent,
    type WorkflowRuleParams as WorkflowRuleParams,
    type WorkflowRunStatus as WorkflowRunStatus,
    type WorkflowStatic as WorkflowStatic,
    type WorkflowStaticAction as WorkflowStaticAction,
    type WorkflowStaticActionParams as WorkflowStaticActionParams,
    type WorkflowStaticParams as WorkflowStaticParams,
    type WorkflowStaticResolution as WorkflowStaticResolution,
    type WorkflowThumbnail as WorkflowThumbnail,
    type WorkflowThumbnailAction as WorkflowThumbnailAction,
    type WorkflowThumbnailActionParams as WorkflowThumbnailActionParams,
    type WorkflowThumbnailParams as WorkflowThumbnailParams,
    type WorkflowThumbnailRange as WorkflowThumbnailRange,
    type WorkflowThumbnailRangeParams as WorkflowThumbnailRangeParams,
    type WorkflowTranscript as WorkflowTranscript,
    type WorkflowTranscriptAction as WorkflowTranscriptAction,
    type WorkflowTranscriptActionParams as WorkflowTranscriptActionParams,
    type WorkflowTranscriptParams as WorkflowTranscriptParams,
    type WorkflowTranslation as WorkflowTranslation,
    type WorkflowTranslationAction as WorkflowTranslationAction,
    type WorkflowTranslationActionParams as WorkflowTranslationActionParams,
    type WorkflowTranslationLanguageCode as WorkflowTranslationLanguageCode,
    type WorkflowTranslationParams as WorkflowTranslationParams,
    type WorkflowsPaginatedResults as WorkflowsPaginatedResults,
    type WorkflowCreateParams as WorkflowCreateParams,
    type WorkflowUpdateParams as WorkflowUpdateParams,
    type WorkflowListParams as WorkflowListParams,
  };

  export type AssetOutputError = API.AssetOutputError;
  export type ChunkifyError = API.ChunkifyError;
  export type CreatedVia = API.CreatedVia;
  export type InstanceType = API.InstanceType;
  export type Log = API.Log;
  export type TranscoderStatus = API.TranscoderStatus;
}
