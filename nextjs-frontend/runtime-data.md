# Runtime member data

The homepage reads runtime-data/member.json from the frontend working directory on each request. Keep this directory out of Git and public/. Production links to /var/www/directory-data/tradehome/member.json. The deployment checks this file before building. A missing or invalid dataset will fail the page request, so validate before publication and restore the last valid data tag on failure.

For local development create a fixture in a fresh checkout. Never write through a production symlink.

```sh
mkdir -p runtime-data
ln -s "$HOME/directory-data/tradehome/member.json" runtime-data/member.json
node --experimental-strip-types --test test/members.test.mjs
```

With a local server running, update a sample member by atomically replacing the target file. Refresh the homepage and check search, bookmarks and the saved count. Check that the release and the server PID stay unchanged. Also check featured members.

Keep IDs stable and unique, without pipes. Legacy saves match website URLs. Review migration to a database at 50 sellers.
