# Internal Knowledge Base Management System

## MongoDB Collection Diagram

> This document describes the collections, fields, and relationships
> shown in the submitted collection diagram PDF.

## Contents

1.  [Overview](#1-overview)
2.  [Collection relationship
    diagram](#2-collection-relationship-diagram)
3.  [Collection details](#3-collection-details)
4.  [Relationship summary](#4-relationship-summary)

------------------------------------------------------------------------

## 1. Overview

The collection diagram contains five collections:

-   `USERS`
-   `ARTICLES`
-   `REQUEST`
-   `REQUEST_HISTORY`
-   `REQUEST_HISTORY_ENTRY`

The diagram uses MongoDB `ObjectId` values as document identifiers and
references between related documents.

## 2. Collection relationship diagram

The following Mermaid ER diagram represents the collections and
references shown in the PDF.

``` mermaid
erDiagram
    USERS {
        ObjectId _id PK
        String name
        String email UK
        String passwordHash
        String role "CONTRIBUTOR / ADMIN"
        DateTime createdAt
        DateTime updatedAt
    }

    ARTICLES {
        ObjectId _id PK
        String title
        Text content
        ObjectId createdBy FK
        DateTime createdAt
        DateTime updatedAt
    }

    REQUEST {
        ObjectId _id PK
        ObjectId articleId FK_UK
        ObjectId submittedBy FK
        ObjectId reviewedBy FK "nullable"
        String status "PENDING / APPROVED / REJECTED"
        Integer currentSubmissionNumber
        Text rejectionReason "nullable"
        DateTime submittedAt
        DateTime reviewedAt "nullable"
        DateTime createdAt
        DateTime updatedAt
    }

    REQUEST_HISTORY {
        ObjectId _id PK
        ObjectId requestId FK
        Integer requestNumber
        String submittedTitle
        Text submittedContent
        String status
        DateTime submittedAt
        DateTime closedAt "nullable"
    }

    REQUEST_HISTORY_ENTRY {
        ObjectId _id PK
        ObjectId requestHistoryId FK
        ObjectId performedBy FK
        String action
        String fromStatus
        String toStatus
        Text remarks
        DateTime createdAt
    }

    USERS ||--o{ ARTICLES : "createdBy"
    USERS ||--o{ REQUEST : "submittedBy"
    USERS ||--o{ REQUEST : "reviewedBy"
    ARTICLES ||--o| REQUEST : "articleId"
    REQUEST ||--o{ REQUEST_HISTORY : "requestId"
    REQUEST_HISTORY ||--o{ REQUEST_HISTORY_ENTRY : "requestHistoryId"
    USERS ||--o{ REQUEST_HISTORY_ENTRY : "performedBy"
```

## 3. Collection details

### 3.1 USERS

Stores user account information.

  Field            Data type   Constraint / description
  ---------------- ----------- --------------------------
  `_id`            ObjectId    Primary key
  `name`           String      User name
  `email`          String      Unique
  `passwordHash`   String      Hashed password
  `role`           String      `CONTRIBUTOR` or `ADMIN`
  `createdAt`      DateTime    Account creation date
  `updatedAt`      DateTime    Last update date

### 3.2 ARTICLES

Stores knowledge articles created by users.

  Field         Data type   Constraint / description
  ------------- ----------- --------------------------------------
  `_id`         ObjectId    Primary key
  `title`       String      Article title
  `content`     Text        Article content
  `createdBy`   ObjectId    Foreign-key reference to `USERS._id`
  `createdAt`   DateTime    Creation date
  `updatedAt`   DateTime    Last update date

### 3.3 REQUEST

Stores the current submission/review request associated with an article.

  ---------------------------------------------------------------------------
  Field                       Data type               Constraint /
                                                      description
  --------------------------- ----------------------- -----------------------
  `_id`                       ObjectId                Primary key

  `articleId`                 ObjectId                Unique foreign-key
                                                      reference to
                                                      `ARTICLES._id`

  `submittedBy`               ObjectId                Foreign-key reference
                                                      to `USERS._id`

  `reviewedBy`                ObjectId                Nullable foreign-key
                                                      reference to
                                                      `USERS._id`

  `status`                    String                  `PENDING`, `APPROVED`,
                                                      or `REJECTED`

  `currentSubmissionNumber`   Integer                 Current submission
                                                      number

  `rejectionReason`           Text                    Nullable

  `submittedAt`               DateTime                Submission date and
                                                      time

  `reviewedAt`                DateTime                Nullable review date
                                                      and time

  `createdAt`                 DateTime                Creation date

  `updatedAt`                 DateTime                Last update date
  ---------------------------------------------------------------------------

### 3.4 REQUEST_HISTORY

Stores submitted versions/history for a request.

  Field                Data type   Constraint / description
  -------------------- ----------- ----------------------------------------
  `_id`                ObjectId    Primary key
  `requestId`          ObjectId    Foreign-key reference to `REQUEST._id`
  `requestNumber`      Integer     Request number
  `submittedTitle`     String      Title at the time of submission
  `submittedContent`   Text        Content at the time of submission
  `status`             String      Submission status
  `submittedAt`        DateTime    Submission date and time
  `closedAt`           DateTime    Nullable closing date and time

### 3.5 REQUEST_HISTORY_ENTRY

Stores individual actions performed on a request-history record.

  -----------------------------------------------------------------------
  Field                   Data type               Constraint /
                                                  description
  ----------------------- ----------------------- -----------------------
  `_id`                   ObjectId                Primary key

  `requestHistoryId`      ObjectId                Foreign-key reference
                                                  to
                                                  `REQUEST_HISTORY._id`

  `performedBy`           ObjectId                Foreign-key reference
                                                  to `USERS._id`

  `action`                String                  Action performed

  `fromStatus`            String                  Previous status

  `toStatus`              String                  New status

  `remarks`               Text                    Remarks about the
                                                  action

  `createdAt`             DateTime                Date and time of the
                                                  action
  -----------------------------------------------------------------------

## 4. Relationship summary

  ------------------------------------------------------------------------------------
  Referencing collection    Field                Referenced          Referenced field
                                                 collection          
  ------------------------- -------------------- ------------------- -----------------
  `ARTICLES`                `createdBy`          `USERS`             `_id`

  `REQUEST`                 `articleId`          `ARTICLES`          `_id`

  `REQUEST`                 `submittedBy`        `USERS`             `_id`

  `REQUEST`                 `reviewedBy`         `USERS`             `_id`

  `REQUEST_HISTORY`         `requestId`          `REQUEST`           `_id`

  `REQUEST_HISTORY_ENTRY`   `requestHistoryId`   `REQUEST_HISTORY`   `_id`

  `REQUEST_HISTORY_ENTRY`   `performedBy`        `USERS`             `_id`
  ------------------------------------------------------------------------------------

------------------------------------------------------------------------

**Note:** The field names, data types, constraints, and relationships
above are transcribed from the supplied collection diagram PDF. The
diagram uses relational terms such as primary key and foreign key to
explain document identifiers and references in the MongoDB data model.
