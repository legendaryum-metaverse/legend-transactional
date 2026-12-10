/**
 * Represents the winners of a ranking with their respective rewards
 */
export interface RankingWinners {
  userId: string;
  reward: string;
}

/**
 * Represents a completed ranking with its title, reward type, and winners
 */
export interface CompletedRanking {
  title: string;
  description: string;
  authorEmail: string;
  /**
   * End date converted to string
   */
  endsAt: string;
  /**
   * JSON stringified with each user's rewards
   */
  reward: string;
  rewardType: string;
  winners: RankingWinners[];
  // Present only if reward_type is "Nft"
  nftBlockchainNetwork?: string;
  nftContractAddress?: string;
  // Present only if reward_type is "Crypto"
  walletCryptoAsset?: string;
  /** Optional notification config forwarded from rankings (dynamic template data) */
  notificationConfig?: Record<string, unknown> & {
    button_link?: string;
    button_text?: string;
  };
}

/**
 * Represents the possible genders a social user can have
 */
export const gender = {
  Male: 'MALE',
  Female: 'FEMALE',
  Undefined: 'UNDEFINED',
} as const;

/**
 * The `Gender` type is derived from the keys of the `gender`
 */
export type Gender = (typeof gender)[keyof typeof gender];

/**
 * Representes the user location
 */
export interface UserLocation {
  continent: string;
  country: string;
  region: string;
  city: string;
}

/**
 * Represents the social user model
 */
export interface SocialUser {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  gender: Gender;
  isPublicProfile?: boolean;
  followers: string[];
  following: string[];
  email: string;
  birthday?: Date;
  location?: UserLocation;
  avatar?: string;
  avatarScreenshot?: string;
  userImage?: string;
  glbUrl?: string;
  description?: string;
  socialMedia?: Map<string, string>;
  preferences: string[];
  blockedUsers: string[];
  RPMAvatarId?: string;
  RPMUserId?: string;
  paidPriceId?: string;
  createdAt: Date;
}

/**
 * Represents the available event's payload in the system.
 */
export interface EventPayload {
  /**
   * Test purpose
   *
   * Event broadcast by the "Image" test microservice.
   * @internal
   */
  'test.image': {
    image: string;
  };
  /**
   * Test purpose
   *
   * Event broadcast by the "Mint" test microservice.
   * @internal
   */
  'test.mint': {
    mint: string;
  };
  //////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Event to notify the deletion of a user.
   */
  'auth.deleted_user': {
    userId: string;
  };
  /**
   * Event to logout a user.
   */
  'auth.logout_user': {
    userId: string;
  };
  /**
   * Event to duplicate minimal user data in the microservice that listens to it. This occurs when the user is created.
   */
  'auth.new_user': {
    id: string;
    email: string;
    username: string;
    userlastname: string;
    createdAt?: string;
  };
  /**
   * Event to notify when a user is blocked (permanent emits only).
   */
  'auth.blocked_user': {
    userId: string;
    blockType: 'permanent' | 'temporary';
    blockReason?: string;
    blockExpirationHours?: number;
  };
  /**
   * Event published when an operation is created. identity_mode is immutable
   * once an operation exists, so this creation-time event is the only one a
   * consumer needs to build a local {operationId -> identityMode} projection
   * (IDR-01, MODULO-IDENTITY-RESOLVER.md).
   */
  'auth.operation_created': {
    operationId: string;
    identityMode: 'delegated' | 'managed';
  };
  /**
   * The full current state of an operation, published on creation and on every
   * update. A snapshot, not a diff: applying it is idempotent, so a consumer
   * keeping a local operations catalog overwrites its row wholesale.
   *
   * `updatedAt` is what makes that safe under redelivery and out-of-order
   * arrival — a snapshot older than the row already stored is discarded.
   *
   * `organizationSlug` and `clientType` belong to the organization rather than
   * the operation, and are denormalized here so a consumer does not need a
   * second round trip to render or group by them.
   *
   * Fiscal and network identity (tax id, fiscal address, postal code, IP
   * allowlist) stay out on purpose: this is broadcast to every subscribed
   * microservice and no consumer of this event needs them.
   */
  'auth.operation_snapshot': {
    operationId: string;
    organizationId: string;
    organizationSlug: string;
    clientType: 'enterprise' | 'operator' | 'app' | 'miniapp';
    legalName: string;
    countryCode: string;
    currency: string;
    identityMode: 'delegated' | 'managed';
    status: 'active' | 'suspended' | 'archived';
    updatedAt: string;
  };
  /**
   * Event published when a mission is created and submitted for review.
   */
  'legend_missions.new_mission_created': {
    missionId: number;
    title: string;
    author: string;
    authorEmail: string;
    rewardKind: 'discount_code' | 'gift_card';
    startDate: string;
    endDate: string;
  };
  /**
   * Event to set a mission in progress
   */
  'legend_missions.ongoing_mission': {
    redisKey: string;
  };
  /**
   * Event triggered when a mission finishes and needs to send final reports to participants.
   * Emitted by the finalize ticker when an active mission reaches its end_date.
   * Aggregate stat fields are optional — zero values mean not available.
   */
  'legend_missions.mission_finished': {
    missionTitle: string;
    participants: Array<{
      userId?: string;
      email?: string;
      position?: number;
    }>;
    author?: string;
    authorEmail?: string;
    totalSeats?: number;
    registeredParticipants?: number;
    rewardKind?: string;
    startDate?: string;
    endDate?: string;
  };
  /**
   * Event emitted by the finalize ticker when an approved mission reaches its start_date and becomes active.
   * Consumed by legend-send-email to notify the mission author and admin team.
   */
  'legend_missions.mission_activated': {
    title: string;
    author: string;
    authorEmail: string;
    startDate: string;
    endDate: string;
  };
  /**
   * Event published when an admin approves a mission.
   */
  'legend_missions.mission_approved': {
    missionId: number;
    title: string;
    authorEmail: string;
    startDate: string;
  };
  /**
   * Event published when an admin rejects a mission.
   */
  'legend_missions.mission_rejected': {
    missionId: number;
    title: string;
    authorEmail: string;
    adminNotes: string;
  };
  /**
   * Event triggered to send an email notification when a user redeems a discount code.
   * Optional redeem URLs trigger the redeem-variant template (two extra buttons).
   */
  'legend_missions.send_email_code_exchange_mission_completed': {
    userId: string;
    missionTitle: string;
    codeValue: string;
    codeDescription: string;
    ecommerceRedeemUrl?: string;
    mapsRedeemUrl?: string;
    templateName?: string;
  };
  /**
   * Event triggered to send an email with a gift card download link to the mission winner.
   */
  'legend_missions.send_email_gift_card_mission_completed': {
    userId: string;
    missionTitle: string;
    description: string;
    fileKey: string;
    ecommerceRedeemUrl?: string;
    mapsRedeemUrl?: string;
    templateName?: string;
  };
  /**
   * Event to send emails to winners when the ranking finishes
   */
  'legend_rankings.rankings_finished': {
    completedRankings: CompletedRanking[];
  };
  /**
   * A distinct player's first participation in a ranking was recorded (the
   * billable unit - the same player playing 50 times counts once).
   * Invalidation signal, not a snapshot: consumers re-fetch the count they
   * need rather than trust a total baked into the event.
   */
  'legend_rankings.billable_participant_recorded': {
    operationId: string;
    sourceType: string;
    sourceId: string;
    // Needed so consumers can dedupe on (operationId, sourceType, sourceId,
    // userRef) - the same composite key billable_participants uses - and
    // stay correct under RabbitMQ redelivery instead of double-counting.
    userRef: string;
    occurredAt: string;
  };
  /**
   * Event to deliver intermediate reward (e.g., first game)
   */
  'legend_rankings.intermediate_reward': {
    userId: string;
    rankingId: number;
    intermediateRewardType: string;
    rewardConfig: Record<string, unknown>;
    templateName: string;
    templateData: Record<string, unknown>;
  };
  /**
   * Event to deliver participation reward (post-ranking)
   */
  'legend_rankings.participation_reward': {
    userId: string;
    rankingId: number;
    participationRewardType: string;
    rewardConfig: Record<string, unknown>;
    templateName: string;
    templateData: Record<string, unknown>;
  };
  /**
   * Event to notify when a ranking is created
   */
  'legend_rankings.new_ranking_created': {
    title: string;
    description: string;
    authorEmail: string;
    rewardType: string;
    startAt: string;
    endsAt: string;
    nftBlockchainNetwork?: string;
    nftContractAddress?: string;
    walletCryptoAsset?: string;
    notificationConfig?: {
      customEmails?: string[];
      templateName: string;
    };
  };
  /**
   * Event to notify when a ranking is submitted for review
   */
  'legend_rankings.ranking_submitted_for_review': {
    rankingId: number;
    title: string;
    authorEmail: string;
    createdAt: string;
  };
  /**
   * Event to notify when a ranking is approved
   */
  'legend_rankings.ranking_approved': {
    rankingId: number;
    title: string;
    authorEmail: string;
    startAt: string;
  };
  /**
   * Event to notify when a ranking is rejected
   */
  'legend_rankings.ranking_rejected': {
    rankingId: number;
    title: string;
    authorEmail: string;
    reasons: string;
  };
  /**
   * Event to notify when a ranking is activated
   */
  'legend_rankings.ranking_activated': {
    rankingId: number;
    title: string;
    authorEmail: string;
    startAt: string;
  };
  /**
   * Event triggered when a product virtual is deleted
   */
  'legend_showcase.product_virtual_deleted': {
    productVirtualId: string;
    productVirtualSlug: string;
  };
  /**
   * Event to update the allowed mission subscription IDs
   */
  'legend_showcase.update_allowed_mission_subscription_ids': {
    productVirtualSlug: string;
    allowedSubscriptionIds: string[];
  };
  /**
   * Event to update the allowed ranking subscription IDs
   */
  'legend_showcase.update_allowed_ranking_subscription_ids': {
    productVirtualId: string;
    allowedSubscriptionIds: string[];
  };
  /**
   * Event to block chat between two users.
   */
  'social.block_chat': {
    userId: string;
    userToBlockId: string;
  };
  /**
   * New user in social table in social microservice
   */
  'social.new_user': {
    socialUser: SocialUser;
  };
  /**
   * Event to unblock chat between two users.
   */
  'social.unblock_chat': {
    userId: string;
    userToUnblockId: string;
  };
  /**
   * A social user has been updated
   */
  'social.updated_user': {
    socialUser: SocialUser;
  };
  /**
   * A country was created in the Country Registry (source of truth in social).
   * Consumers (rankings, events, etc.) upsert their local projection keyed by `code`.
   */
  'social.country_created': {
    code: string;
    name: string;
    isEnabled: boolean;
  };
  /**
   * A country in the Country Registry was updated (name and/or isEnabled changed).
   * Consumers upsert their local projection keyed by `code`.
   */
  'social.country_updated': {
    code: string;
    name: string;
    isEnabled: boolean;
  };
  /**
   * A country was removed from the Country Registry.
   * Consumers delete the matching entry from their local projection.
   */
  'social.country_deleted': {
    code: string;
  };
  //////////////////////////////////////////////////////////////////////////////////////////////////////
  // AUDIT EVENTS - For tracking event lifecycle and debugging
  //////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Emitted when an event is published by a microservice (audit tracking)
   */
  'audit.published': {
    /**
     * The microservice that published the event
     */
    publisher_microservice: string;
    /**
     * The event that was published
     */
    published_event: string;
    /**
     * Timestamp when the event was published (UNIX timestamp in milliseconds)
     */
    published_at: number;
    /**
     * UUID v7 unique identifier for cross-event tracking
     */
    event_id: string;
  };
  /**
   * Emitted when an event is received by a microservice before processing starts (audit tracking)
   */
  'audit.received': {
    /**
     * The microservice that published the original event
     */
    publisher_microservice: string;
    /**
     * The microservice that received the event
     */
    receiver_microservice: string;
    /**
     * The event that was received
     */
    received_event: string;
    /**
     * Timestamp when the event was received (UNIX timestamp in milliseconds)
     */
    received_at: number;
    /**
     * The queue name from which the event was consumed
     */
    queue_name: string;
    /**
     * UUID v7 from message properties for cross-event tracking
     */
    event_id: string;
  };
  /**
   * Emitted when an event is successfully processed by a microservice for audit tracking
   */
  'audit.processed': {
    /**
     * The microservice that published the original event
     */
    publisher_microservice: string;
    /**
     * The microservice that processed the event
     */
    processor_microservice: string;
    /**
     * The original event that was processed
     */
    processed_event: string;
    /**
     * Timestamp when the event was processed (UNIX timestamp in milliseconds)
     */
    processed_at: number;
    /**
     * The queue name where the event was consumed
     */
    queue_name: string;
    /**
     * UUID v7 from message properties for cross-event tracking
     */
    event_id: string;
  };
  /**
   * Emitted when a message is rejected/nacked and sent to dead letter queue
   */
  'audit.dead_letter': {
    /**
     * The microservice that published the original event
     */
    publisher_microservice: string;
    /**
     * The microservice that rejected the event
     */
    rejector_microservice: string;
    /**
     * The original event that was rejected
     */
    rejected_event: string;
    /**
     * Timestamp when the event was rejected (UNIX timestamp in milliseconds)
     */
    rejected_at: number;
    /**
     * The queue name where the event was rejected from
     */
    queue_name: string;
    /**
     * Reason for rejection (delay, fibonacci_strategy, etc.)
     */
    rejection_reason: 'delay' | 'fibonacci_strategy';
    /**
     * Optional retry count
     */
    retry_count?: number;
    /**
     * UUID v7 from message properties for cross-event tracking
     */
    event_id: string;
  };
  //////////////////////////////////////////////////////////////////////////////////////////////////////
  // BILLING EVENTS - Payment and subscription domain events (No Stripe leakage)
  //////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Payment has been created and is pending
   */
  'billing.payment_created': {
    paymentId: string;
    userId: string;
    amount: number;
    currency: string;
    status: 'pending' | 'processing';
    metadata: Record<string, string>;
    occurredAt: string;
  };
  /**
   * Payment completed successfully
   */
  'billing.payment_succeeded': {
    paymentId: string;
    userId: string;
    amount: number;
    currency: string;
    metadata: Record<string, string>;
    occurredAt: string;
  };
  /**
   * Payment failed
   */
  'billing.payment_failed': {
    paymentId: string;
    userId: string;
    amount: number;
    currency: string;
    failureReason: string | null;
    metadata: Record<string, string>;
    occurredAt: string;
  };
  /**
   * Payment was refunded (fully or partially)
   */
  'billing.payment_refunded': {
    paymentId: string;
    userId: string;
    amount: number;
    refundedAmount: number;
    currency: string;
    metadata: Record<string, string>;
    occurredAt: string;
  };
  'billing.invoice_charge_created': {
    chargeId: string;
    userId: string;
    amount: number;
    currency: string;
    metadata: Record<string, string>;
    occurredAt: string;
  };
  /**
   * New subscription created
   */
  'billing.subscription_created': {
    subscriptionId: string;
    userId: string;
    planId: string;
    planSlug: string;
    status: 'pending' | 'active' | 'trialing';
    periodStart: string;
    periodEnd: string;
    occurredAt: string;
    features?: string[];
  };
  /**
   * Subscription was updated (plan change, status change, etc.)
   */
  'billing.subscription_updated': {
    subscriptionId: string;
    userId: string;
    planId: string;
    planSlug: string;
    status: 'active' | 'past_due' | 'unpaid' | 'paused' | 'trialing';
    cancelAtPeriodEnd: boolean;
    periodStart: string;
    periodEnd: string;
    occurredAt: string;
    features?: string[];
  };
  /**
   * Subscription was renewed (new billing period started)
   */
  'billing.subscription_renewed': {
    subscriptionId: string;
    userId: string;
    planId: string;
    planSlug: string;
    periodStart: string;
    periodEnd: string;
    occurredAt: string;
    features?: string[];
  };
  /**
   * Subscription was canceled (still active until period end)
   */
  'billing.subscription_canceled': {
    subscriptionId: string;
    userId: string;
    planId: string;
    planSlug: string;
    canceledAt: string;
    occurredAt: string;
  };
  /**
   * Subscription has expired (no longer active)
   */
  'billing.subscription_expired': {
    subscriptionId: string;
    userId: string;
    planId: string;
    planSlug: string;
    expiredAt: string;
    occurredAt: string;
  };
  //////////////////////////////////////////////////////////////////////////////////////////////////////
  // PLATFORM EVENTS - Level 1 entitlements (operation pays SIPLEI), see legend-billing/docs/ENTITLEMENTS.md
  //////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * An operation's effective feature set changed (plan assignment or feature
   * override). Invalidation signal only, not a snapshot: consumers refetch
   * from legend-billing rather than trust a payload that could drift from
   * the feature schema. Fired from invalidateOperationFeatures() right after
   * the local Redis key is dropped, so every service's cached copy expires
   * together instead of independently on a 1h TTL.
   */
  'platform.operation_features_changed': {
    operationId: string;
  };
  //////////////////////////////////////////////////////////////////////////////////////////////////////
  // LEGEND EVENTS - Event and registration domain events
  //////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * New event created
   */
  'legend_events.new_event_created': {
    eventId: number;
    title: string;
    description: string;
    authorEmail: string;
    rewardType?: string;
    startDate: string;
    endDate: string;
    maxPlayers?: number;
    ticketPriceUsd?: number;
    isFreeTournament: boolean;
    notificationConfig?: {
      customEmails?: string[];
      templateName: string;
    };
  };
  /**
   * Event has started
   */
  'legend_events.event_started': {
    eventId: number;
    title: string;
    startedAt: string;
  };
  /**
   * Event has ended
   */
  'legend_events.event_ended': {
    eventId: number;
    title: string;
    endedAt: string;
    totalParticipants: number;
  };
  /**
   * Player registered for an event (paid or free)
   */
  'legend_events.player_registered': {
    eventId: number;
    userId: string;
    paymentId?: string;
    amountPaid?: number;
    isFree: boolean;
    registeredAt: string;
  };
  /**
   * Player joined the waitlist (event full)
   */
  'legend_events.player_joined_waitlist': {
    eventId: number;
    userId: string;
    position: number;
    joinedAt: string;
  };
  /**
   * Score submitted for an event
   */
  'legend_events.score_submitted': {
    eventId: number;
    userId: string;
    score: number;
    totalScore: number;
    matchId?: string;
    submittedAt: string;
  };
  /**
   * Events have finished, send emails to winners
   */
  'legend_events.events_finished': {
    completedEvents: Array<{
      eventId: number;
      title: string;
      description: string;
      authorEmail: string;
      endsAt: string;
      reward?: string;
      rewardType?: string;
      winners: Array<{
        userId: string;
        position: number;
        score: number;
      }>;
      notificationConfig?: Record<string, unknown>;
    }>;
  };
  /**
   * Intermediate reward delivered during event
   */
  'legend_events.intermediate_reward': {
    userId: string;
    eventId: number;
    intermediateRewardType: string;
    rewardConfig: Record<string, unknown>;
    templateName: string;
    templateData: Record<string, unknown>;
  };
  /**
   * Participation reward delivered post-event
   */
  'legend_events.participation_reward': {
    userId: string;
    eventId: number;
    participationRewardType: string;
    rewardConfig: Record<string, unknown>;
    templateName: string;
    templateData: Record<string, unknown>;
  };
}
/**
 * Represents the available events in the system.
 */
export const microserviceEvent = {
  'TEST.IMAGE': 'test.image',
  'TEST.MINT': 'test.mint',
  ///////////////////////////
  // AUDIT EVENTS - For tracking event lifecycle
  'AUDIT.PUBLISHED': 'audit.published',
  'AUDIT.RECEIVED': 'audit.received',
  'AUDIT.PROCESSED': 'audit.processed',
  'AUDIT.DEAD_LETTER': 'audit.dead_letter',
  ///////////////////////////
  'AUTH.DELETED_USER': 'auth.deleted_user',
  'AUTH.LOGOUT_USER': 'auth.logout_user',
  'AUTH.NEW_USER': 'auth.new_user',
  'AUTH.BLOCKED_USER': 'auth.blocked_user',
  'AUTH.OPERATION_CREATED': 'auth.operation_created',
  'AUTH.OPERATION_SNAPSHOT': 'auth.operation_snapshot',
  'LEGEND_MISSIONS.NEW_MISSION_CREATED': 'legend_missions.new_mission_created',
  'LEGEND_MISSIONS.ONGOING_MISSION': 'legend_missions.ongoing_mission',
  'LEGEND_MISSIONS.MISSION_FINISHED': 'legend_missions.mission_finished',
  'LEGEND_MISSIONS.MISSION_ACTIVATED': 'legend_missions.mission_activated',
  'LEGEND_MISSIONS.MISSION_APPROVED': 'legend_missions.mission_approved',
  'LEGEND_MISSIONS.MISSION_REJECTED': 'legend_missions.mission_rejected',
  'LEGEND_MISSIONS.SEND_EMAIL_CODE_EXCHANGE_MISSION_COMPLETED':
    'legend_missions.send_email_code_exchange_mission_completed',
  'LEGEND_MISSIONS.SEND_EMAIL_GIFT_CARD_MISSION_COMPLETED': 'legend_missions.send_email_gift_card_mission_completed',
  'LEGEND_RANKINGS.RANKINGS_FINISHED': 'legend_rankings.rankings_finished',
  'LEGEND_RANKINGS.BILLABLE_PARTICIPANT_RECORDED': 'legend_rankings.billable_participant_recorded',
  'LEGEND_RANKINGS.NEW_RANKING_CREATED': 'legend_rankings.new_ranking_created',
  'LEGEND_RANKINGS.RANKING_SUBMITTED_FOR_REVIEW': 'legend_rankings.ranking_submitted_for_review',
  'LEGEND_RANKINGS.RANKING_APPROVED': 'legend_rankings.ranking_approved',
  'LEGEND_RANKINGS.RANKING_REJECTED': 'legend_rankings.ranking_rejected',
  'LEGEND_RANKINGS.RANKING_ACTIVATED': 'legend_rankings.ranking_activated',
  'LEGEND_RANKINGS.INTERMEDIATE_REWARD': 'legend_rankings.intermediate_reward',
  'LEGEND_RANKINGS.PARTICIPATION_REWARD': 'legend_rankings.participation_reward',
  'LEGEND_SHOWCASE.PRODUCT_VIRTUAL_DELETED': 'legend_showcase.product_virtual_deleted',
  'LEGEND_SHOWCASE.UPDATE_ALLOWED_MISSION_SUBSCRIPTION_IDS': 'legend_showcase.update_allowed_mission_subscription_ids',
  'LEGEND_SHOWCASE.UPDATE_ALLOWED_RANKING_SUBSCRIPTION_IDS': 'legend_showcase.update_allowed_ranking_subscription_ids',
  'SOCIAL.BLOCK_CHAT': 'social.block_chat',
  'SOCIAL.NEW_USER': 'social.new_user',
  'SOCIAL.UNBLOCK_CHAT': 'social.unblock_chat',
  'SOCIAL.UPDATED_USER': 'social.updated_user',
  'SOCIAL.COUNTRY_CREATED': 'social.country_created',
  'SOCIAL.COUNTRY_UPDATED': 'social.country_updated',
  'SOCIAL.COUNTRY_DELETED': 'social.country_deleted',
  ///////////////////////////
  // BILLING EVENTS
  'BILLING.PAYMENT_CREATED': 'billing.payment_created',
  'BILLING.PAYMENT_SUCCEEDED': 'billing.payment_succeeded',
  'BILLING.PAYMENT_FAILED': 'billing.payment_failed',
  'BILLING.PAYMENT_REFUNDED': 'billing.payment_refunded',
  'BILLING.INVOICE_CHARGE_CREATED': 'billing.invoice_charge_created',
  'BILLING.SUBSCRIPTION_CREATED': 'billing.subscription_created',
  'BILLING.SUBSCRIPTION_UPDATED': 'billing.subscription_updated',
  'BILLING.SUBSCRIPTION_RENEWED': 'billing.subscription_renewed',
  'BILLING.SUBSCRIPTION_CANCELED': 'billing.subscription_canceled',
  'BILLING.SUBSCRIPTION_EXPIRED': 'billing.subscription_expired',
  ///////////////////////////
  // PLATFORM EVENTS
  'PLATFORM.OPERATION_FEATURES_CHANGED': 'platform.operation_features_changed',
  ///////////////////////////
  // LEGEND EVENTS
  'LEGEND_EVENTS.NEW_EVENT_CREATED': 'legend_events.new_event_created',
  'LEGEND_EVENTS.EVENT_STARTED': 'legend_events.event_started',
  'LEGEND_EVENTS.EVENT_ENDED': 'legend_events.event_ended',
  'LEGEND_EVENTS.PLAYER_REGISTERED': 'legend_events.player_registered',
  'LEGEND_EVENTS.PLAYER_JOINED_WAITLIST': 'legend_events.player_joined_waitlist',
  'LEGEND_EVENTS.SCORE_SUBMITTED': 'legend_events.score_submitted',
  'LEGEND_EVENTS.EVENTS_FINISHED': 'legend_events.events_finished',
  'LEGEND_EVENTS.INTERMEDIATE_REWARD': 'legend_events.intermediate_reward',
  'LEGEND_EVENTS.PARTICIPATION_REWARD': 'legend_events.participation_reward',
} as const;
/**
 * Available microservices events in the system.
 */
export type MicroserviceEvent = (typeof microserviceEvent)[keyof typeof microserviceEvent];
