# Storage

## Upload image for Authenticated Users

```sql
create policy "Authenticated users can upload"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'your_actual_bucket_id'
);
```
and also make sure the bucket is `public`

- Upload
- Images
- PDF
- Videos
- Documents
- Buckets
- Public bucket
- Private bucket
- Image URL
- Delete
- Update
- Policies
- Signed URLs
