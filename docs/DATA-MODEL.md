# Initial Data Model

This is a starting point, not a final schema. Review and refine before implementation.

## User
- `_id`
- `displayName`
- `email` (private)
- `avatarUrl` (optional)
- `educationLevel` (optional)
- `institution` (optional)
- `interests[]`
- `role` (user/moderator/admin)
- `createdAt`, `updatedAt`

## Resource
- `_id`
- `title`
- `description`
- `subject`
- `courseOrLevel`
- `resourceType`
- `fileUrl` or `sourceUrl`
- `submittedBy`
- `status` (pending/approved/rejected)
- `reportedCount`
- `createdAt`, `updatedAt`

## Opportunity
- `_id`
- `title`
- `organization`
- `opportunityType`
- `description`
- `location`
- `workMode`
- `eligibility`
- `deadline`
- `sourceUrl`
- `submittedBy`
- `status`
- `createdAt`, `updatedAt`

## Task
- `_id`
- `userId`
- `title`
- `description` (optional)
- `dueAt` (optional)
- `priority`
- `status`
- `createdAt`, `updatedAt`

## ScheduleItem
- `_id`
- `userId`
- `title`
- `startAt`
- `endAt`
- `repeatRule` (optional)
- `createdAt`, `updatedAt`

## Post
- `_id`
- `authorId`
- `content`
- `tags[]`
- `status`
- `createdAt`, `updatedAt`

## Comment
- `_id`
- `postId`
- `authorId`
- `content`
- `status`
- `createdAt`, `updatedAt`

## Bookmark
- `_id`
- `userId`
- `targetType`
- `targetId`
- `createdAt`

## ModerationReport
- `_id`
- `reporterId`
- `targetType`
- `targetId`
- `reason`
- `details` (optional)
- `status`
- `createdAt`, `updatedAt`

## Privacy notes
- Never expose email or private planner records in public profile APIs.
- Use ownership checks for tasks, schedule items, and bookmarks.
- Consider retention and deletion policies for accounts and uploaded files.
