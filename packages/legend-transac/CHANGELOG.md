# legend-transactional

## 4.2.1

### Patch Changes

- 7b062fc: Publish events and queue messages as persistent with broker confirms, stop logging message content on retry exhaustion, emit audit.dead_letter only when a message is discarded, and add optional createdAt to auth.new_user.

## 4.2.0

### Minor Changes

- 4ab5df0: Add billing.invoice_charge_created event

## 4.1.0

### Minor Changes

- 1b053c9: add auth.operation_snapshot event

## 4.0.1

### Patch Changes

- e14a67b: modification payload billing
- 976427f: add legend_rankings.billable_participant_recorded event

## 4.0.0

### Major Changes

- 37744a6: add siplei

## 3.0.4

### Patch Changes

- 19c82b7: feat/mission

## 3.0.3

### Patch Changes

- 66b4de5: add social.country\_\* event payloads

## 3.0.2

### Patch Changes

- c021211: Re-run OIDC trusted publishing flow under Node 24 (npm 11.x bundled).

## 3.0.1

### Patch Changes

- 8ca8f45: Validate release CI publishes under new @legend-libs scope.

## 2.6.7

### Patch Changes

- 2deabe5: add legend-game-analytics to available microservices

## 2.6.6

### Patch Changes

- 3e37f47: add ranking lifecycle event mappings

## 2.6.5

### Patch Changes

- f406682: just testing credentials

## 2.6.4

### Patch Changes

- e9bc600: support alphanumeric reward codes for final rankings

## 2.6.3

### Patch Changes

- 22ea94b: export legend-events microservice types and interfaces

## 2.6.2

### Patch Changes

- 006d7ed: add billing payment and subscription events

## 2.6.1

### Patch Changes

- 57f104b: more resources deleted

## 2.6.0

### Minor Changes

- 344e15e: Micro cleaning https://legendaryum.atlassian.net/browse/LE-3857

## 2.5.3

### Patch Changes

- 97a80e7: updates in jsdocs about nacking

## 2.5.2

### Patch Changes

- f904c50: add field "start_at" for ranking

## 2.5.1

### Patch Changes

- 813f2ce: add notificationConfig field

## 2.5.0

### Minor Changes

- b3804b6: timestamps in ms in audit events

## 2.4.1

### Patch Changes

- 2a64093: register participation_reward

## 2.4.0

### Minor Changes

- de853c6: uuid lib in external build

## 2.3.3

### Patch Changes

- 74ba333: event_int in audit logs

## 2.3.2

### Patch Changes

- fe5fea4: unnecesary resource re-creation

## 2.3.1

### Patch Changes

- a8ff749: correct types

## 2.3.0

### Minor Changes

- 8908783: Logging audit eda

## 2.2.3

### Patch Changes

- 49f4b9a: add intermediate rewards support

## 2.2.2

### Patch Changes

- c642a60: add auth.blocked_user event support

## 2.2.1

### Patch Changes

- 52b8309: add payload event 'legend_missions.mission_finished

## 2.2.0

### Minor Changes

- 6bacaba: add event legend_missions.mission_finished

## 2.1.2

### Patch Changes

- bde8e2d: new ranking created

## 2.1.1

### Patch Changes

- 9029ab9: return socialMedia type to Map in SocialUser

## 2.1.0

### Minor Changes

- 47e8366: events: set crypto reward to string; SocialUser.socialMedia -> Record<string, string>

## 2.0.5

### Patch Changes

- 87dd50e: add events to notify by email when a user completes a mission

## 2.0.4

### Patch Changes

- 1d8a0d4: event replacement by a saga to transfer rewards from a crypto mission

## 2.0.3

### Patch Changes

- 292ff64: feat: new event to notify that a user has completed a mission with crypto reward

## 2.0.2

### Patch Changes

- e05f0bd: feat: new event 'legend_missions.new_mission_created'

## 2.0.1

### Patch Changes

- ec95144: feat: new event 'legend_showcase.product_virtual_deleted'

## 2.0.0

### Major Changes

- 3fb6b86: New version of "amqlib" 0.10.7 changes the type of the connection from "Connection" to "ChannelMode"

## 1.5.18

### Patch Changes

- 6ad8e60: feat: new events to update allowed ranking and mission subscription ids

## 1.5.17

### Patch Changes

- 6cbf7ee: feat: add 'walletCryptoAsset' field in CompletedRanking interface

## 1.5.16

### Patch Changes

- 2f5d114: feat: add nft fields to CompletedRanking interface

## 1.5.15

### Patch Changes

- 0c3d82c: feat: crypto ranking reward from f64 to string

## 1.5.14

### Patch Changes

- bc39db1: feat: event replacement for sending crypto rewards via a saga

## 1.5.13

### Patch Changes

- 9190d99: new event 'legend_rankings.crypto_ranking_finished'

## 1.5.12

### Patch Changes

- 9848048: feat: replace enum with string in the 'rewardType' field of the 'CompletedRanking' structure

## 1.5.11

### Patch Changes

- a430437: event to update social user

## 1.5.10

### Patch Changes

- f4e35cc: update social.new_user event payload

## 1.5.9

### Patch Changes

- 68624d4: new domain: blockchain

## 1.5.8

### Patch Changes

- c10cd89: update payload for legend_rankings.rankings_finished event

## 1.5.7

### Patch Changes

- 8b0cdcb: new event to send emails to winners when the ranking finishes and fix in the organization of events

## 1.5.6

### Patch Changes

- a71f646: reward users with coins, saga step for coins and commence saga

## 1.5.5

### Patch Changes

- 5c7012d: new event to duplicate minimal user data in the microservice that listens to it. this occurs when the user is created

## 1.5.4

### Patch Changes

- ba5b0ce: Create social user step renamed

## 1.5.3

### Patch Changes

- 6071acc: Commands to create new user in a transaction manner

## 1.5.2

### Patch Changes

- a9185aa: Rankings microservice added

## 1.5.1

### Patch Changes

- 1d7f33f: email is added to 'coins.send_email' event

## 1.5.0

### Minor Changes

- b804faf: Change payment domain to coins

## 1.4.21

### Patch Changes

- 43f4471: Event to delete assets in batch

## 1.4.20

### Patch Changes

- ae2fc9f: micro lengend-send-email added to available microservices list

  Event to set a send a new email to a user

## 1.4.19

### Patch Changes

- b1e371e: micro social media rooms added to available microservices list

## 1.4.18

### Patch Changes

- 336cfa8: coins update subscription event

## 1.4.17

### Patch Changes

- 081dab3: delete step in auth command to update social user image

## 1.4.16

### Patch Changes

- bf124d2: Delete social step from notify client through WS to update-refetch the social user image. Delete commence saga for this action, now is sync in client. Update image picture step in auth to delete the picture, is a base64.

## 1.4.15

### Patch Changes

- 27ff94a: Event to logout a user from all micros.

## 1.4.14

### Patch Changes

- 9465346: no actual content is changed, only testing the new turbo v2 and swc 0.4

## 1.4.13

### Patch Changes

- eaa4eca: Event to set a mission in progress

## 1.4.12

### Patch Changes

- b605c30: micro missions added to available microservices list

## 1.4.11

### Patch Changes

- c1965b6: Delete update_island_room_template_commence_saga

## 1.4.10

### Patch Changes

- 83a51ee: event to give the user coins for completing a mission

## 1.4.9

### Patch Changes

- 3b26ae0: Added new saga update_island_room_template to update data from island rooms in room creators and showcase

## 1.4.8

### Patch Changes

- d92e99c: update payload in room_inventory.update_vp_building_image event

## 1.4.7

### Patch Changes

- 162a3f6: new event auth.deleted_user to delete all related info

## 1.4.6

### Patch Changes

- 154ee03: - new event room_inventory.update_vp_building_image
  - new event room_snapshot.building_change_in_island

## 1.4.5

### Patch Changes

- 60454ba: new event room_creator.created_room to create a new product virtual in showcase

## 1.4.4

### Patch Changes

- 18e5d5a: new event 'room_creator.update_user_room' to update user room

## 1.4.3

### Patch Changes

- 0dfc9d6: Delete commands and an event not longer used in the asset resource purchase flow

## 1.4.2

### Patch Changes

- f19b678: new command 'SavePurchasedResource' in room-inventory and remove 'PurchaseResource' command in room-snapshot

## 1.4.1

### Patch Changes

- 7cc7f3b: Added new event room-snapshot.first_snapshot to to notify the first saved snapshot of a room.

## 1.4.0

### Minor Changes

- 696dab0: Transactional service to handle saga orchestration

## 1.3.1

### Patch Changes

- 350f2fe: new event payments.cancel_pre_purchase_reservation

  new event payments.cancel_pre_purchase_reservation. this event is to cancel the pre-purchase reservation of a resource in room-inventory. when the Redis key in payments expires, it will be removed, and consequently, the pre-purchase reservation will be canceled

## 1.3.0

### Minor Changes

- f698b7f: Healthcheck strategy modified

## 1.2.0

### Minor Changes

- 52294f0: - Init class to retrieve the emitters as methods, each one can prepare the connection.
  - Cleaning resources that are not used anymore.

## 1.1.7

### Patch Changes

- 3d3272f: Removing unitId from purchase_resource_flow

## 1.1.6

### Patch Changes

- 81e1202: change the type of unityId has been changed from string to number

## 1.1.5

### Patch Changes

- 23a63a1: new field in purchase_resource_flow payload. this will serve to store the unityId in room-snapshot, a microservice responsible for managing the resources owned by a user

## 1.1.4

### Patch Changes

- 7142ff7: Fix events blockChat and unblockChat to handle chats in rapid-messaging

## 1.1.3

### Patch Changes

- 4ce4c09: Added new events blockChat and unblockChat to handle chats in rapid-messaging

## 1.1.2

### Patch Changes

- 068f59d: a new saga step has been added in payments and a new microservice, room-inventory, has been added in AvailableMicroservices

## 1.1.1

### Patch Changes

- 4b6c9ee: Added new social command notify_client to communicate with the client via websocket in social server.
  This event will be repeated if the client is not connected to websocket

## 1.1.0

### Minor Changes

- f4342d5: rename nackWithDelayAndRetries for nackWithDelay, Max Retries is optional, otherwise the nacking is forever.

## 1.0.7

### Patch Changes

- 5394777: Added new event payments.notify_client to communicate with the client via web socket in payments server.
  This event will be repeated if the client is not connected to websocket

## 1.0.6

### Patch Changes

- 198374e: export room-snapshot commands file. if this file is not exported, then the commands cannot be used when using the library. also, I also changed the order of importing RoomSnapshotCommands in commands.ts

## 1.0.5

### Patch Changes

- 6b6846d: update saga title: this title will be part of the asset purchase flow, both for deducting coins from a user and for giving them their asset once the transaction is completed. this flow will be used by the 'transactional' microservice and will pass through the 'payments' and 'room-snapshot' microservices

## 1.0.4

### Patch Changes

- 56d381a: new events for purchase resources flow

## 1.0.3

### Patch Changes

- 2d93996: - Fix the error of an export in a circular dependency context
  - Improved build with **tsup**

## 1.0.2

### Patch Changes

- df2049d: saga update_user:image, social.new_user event

## 1.0.1

### Patch Changes

- 5863da4: Fix: deploy

## 1.0.0

### Major Changes

- 6af26b1: ### Enhanced RabbitMQ Microservice Communication
  - **Event-Driven Architecture**: Introduced a robust event-driven communication framework for
    microservices using RabbitMQ. This allows services to publish and subscribe to events, facilitating loosely coupled and scalable interactions.
  - **Saga Orchestration**: Implemented saga pattern support for coordinating complex transactions
    across multiple microservices. The commenceSaga and startGlobalSagaStepListener functions enable reliable long-running workflows with compensation mechanisms.
  - **Transactional Message Handling**: Added the startTransactional function to simplify the
    setup of
    microservices that need to both consume events and participate in sagas. This streamlines the connection, queue configuration, and event/command subscriptions.
  - **Selective Event Consumption**: The connectToEvents function provides fine-grained control over
    which events a microservice subscribes to, reducing unnecessary message processing.
  - **Robust Error Handling**: Implemented negative acknowledgment (NACK) mechanisms with
    configurable
    retry strategies (linear backoff and Fibonacci backoff) to handle failed message processing and ensure eventual consistency.
  - **Optimized Requeuing**: Developed a sophisticated requeuing mechanism for failed messages that
    leverages custom headers and multiple exchanges to route messages specifically back to the microservice that encountered the error.

  ### Improved Code Quality and Maintainability
  - **Detailed Documentation**: Added comprehensive TSDoc comments to all functions and classes,
    providing clear explanations, usage examples, and type information.
  - **Type Safety**: Introduced generics to ensure type safety when working with different
    microservice
    events and payloads.
  - **Refactored Code**: Refactored existing functions like eventCallback to improve code clarity,
    readability, and maintainability.
  - **Code Comments**: Added inline comments to clarify the purpose of specific code blocks and
    configuration details.
  - **Standardized Conventions**: Followed consistent coding conventions throughout the codebase for
    improved consistency and maintainability.

## 0.3.1

### Patch Changes

- 64a1bd5: Comandos para subir una imagen base64 de auth a storage y a social

## 0.3.0

### Minor Changes

- 411338f: It allows **commenceSaga** function connect with a specific uri.

## 0.2.0

### Minor Changes

- ccdd75e: Deprecated events removed, new event added in saga, change from 'pagosv2' to 'payments'

## 0.1.1

### Patch Changes

- 54e3d95: Removing create social user in commence saga, now in api rest

## 0.1.0

### Minor Changes

- d0e3634: Crate new user transaction: commands and new microservices: auth room-creator showcase

## 0.0.6

### Patch Changes

- 585a480: checking build

## 0.0.5

### Patch Changes

- 5c9dd1c: Se elimina report video y el micro de liptv que no se estaba usando

## 0.0.4

### Patch Changes

- 5ae462b: Se agrega commence saga y los steps para enviar token de recuperación de password

## 0.0.3

### Patch Changes

- 0d17ea4: Testeando la action

## 0.0.2

### Patch Changes

- 91520b9: Comandos para comprar imagen,room asset

## 0.0.1

### Patch Changes

- 4e60e5b: nuevo nombre de la librería
