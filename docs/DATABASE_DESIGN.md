# Database Design

PostgreSQL is accessed through Prisma.

## Main models

- `User`: administrator or staff account
- `Member`: gym member; archived with `deletedAt`
- `Trainer`: public trainer profile
- `Program`: public fitness program
- `MembershipPlan`: purchasable plan
- `Membership`: plan assignment to a member
- `Payment`: preserved financial record using `Decimal`
- `Attendance`: check-in/check-out records
- `Message`: public contact submissions
- `Setting`: single gym settings record

## Important rules

- Member emails are unique.
- Member deletion is archival.
- Payment amounts use decimal database values and currency is ETB.
- Membership end dates must be after start dates.
- Open attendance check-ins prevent duplicate check-ins.
