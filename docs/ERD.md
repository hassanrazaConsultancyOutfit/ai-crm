# Entity relationship diagram

```mermaid
erDiagram
    USER ||--o{ LEAD : owns
    USER ||--o{ DEAL : owns
    USER ||--o{ DEAL_STAGE_HISTORY : records
    USER ||--o{ TASK : assigned
    USER ||--o{ ACTIVITY : writes
    COMPANY |o--o{ CONTACT : includes
    COMPANY |o--o{ LEAD : associated_with
    COMPANY |o--o{ DEAL : associated_with
    CONTACT |o--o{ LEAD : associated_with
    CONTACT |o--o{ DEAL : associated_with
    LEAD ||--o{ DEAL : originates
    DEAL ||--o{ DEAL_STAGE_HISTORY : tracks
    LEAD |o--o{ TASK : references
    CONTACT |o--o{ TASK : references
    DEAL |o--o{ TASK : references
    LEAD |o--o{ ACTIVITY : references
    DEAL |o--o{ ACTIVITY : references

    USER {
        uuid id PK
        string email UK
        string passwordHash
        enum role
        boolean isActive
    }
    COMPANY {
        uuid id PK
        string name
        timestamp archivedAt
    }
    CONTACT {
        uuid id PK
        uuid companyId FK
        string email
        timestamp archivedAt
    }
    LEAD {
        uuid id PK
        uuid ownerId FK
        uuid companyId FK
        uuid contactId FK
        enum status
        enum source
        enum priority
        timestamp archivedAt
    }
    DEAL {
        uuid id PK
        uuid leadId FK
        uuid ownerId FK
        uuid companyId FK
        uuid contactId FK
        decimal estimatedValue
        date expectedCloseDate
        enum stage
        timestamp wonAt
        timestamp archivedAt
    }
    DEAL_STAGE_HISTORY {
        uuid id PK
        uuid dealId FK
        uuid changedById FK
        enum fromStage
        enum toStage
        timestamp changedAt
    }
    TASK {
        uuid id PK
        uuid assigneeId FK
        uuid leadId FK
        uuid contactId FK
        uuid dealId FK
        timestamp dueDate
        enum status
        timestamp archivedAt
    }
    ACTIVITY {
        uuid id PK
        uuid authorId FK
        uuid leadId FK
        uuid dealId FK
        timestamp createdAt
    }
```

Each task links to exactly one of a lead, contact, or deal. Each activity links to exactly one of a lead or deal. The migration enforces both rules with PostgreSQL check constraints. The [Prisma schema](../backend/prisma/schema.prisma) lists the complete set of fields and indexes.
