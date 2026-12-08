max@Max-PC:~/IdeaProjects/pcshop$ docker compose -f docker-compose.yaml up
[+] Running 8/8
✔ Network pcshop_default         Created                                                                                                                             0.1s
✔ Volume pcshop_postgres_data    Created                                                                                                                             0.0s
✔ Volume pcshop_grafana_data     Created                                                                                                                             0.0s
✔ Container pcshop-postgres-1    Created                                                                                                                             0.1s
✔ Container pcshop-backend-1     Created                                                                                                                             3.7s
✔ Container pcshop-frontend-1    Created                                                                                                                             3.0s
✔ Container pcshop-prometheus-1  Created                                                                                                                             0.2s
✔ Container pcshop-grafana-1     Created                                                                                                                             0.3s
Attaching to backend-1, frontend-1, grafana-1, postgres-1, prometheus-1
postgres-1  | The files belonging to this database system will be owned by user "postgres".
postgres-1  | This user must also own the server process.
postgres-1  |
postgres-1  | The database cluster will be initialized with locale "en_US.utf8".
postgres-1  | The default database encoding has accordingly been set to "UTF8".
postgres-1  | The default text search configuration will be set to "english".
postgres-1  |
postgres-1  | Data page checksums are disabled.
postgres-1  |
postgres-1  | fixing permissions on existing directory /var/lib/postgresql/data ... ok
postgres-1  | creating subdirectories ... ok
postgres-1  | selecting dynamic shared memory implementation ... posix
postgres-1  | selecting default max_connections ... 100
postgres-1  | selecting default shared_buffers ... 128MB
postgres-1  | selecting default time zone ... UTC
postgres-1  | creating configuration files ... ok
postgres-1  | running bootstrap script ... ok
postgres-1  | sh: locale: not found
postgres-1  | 2026-12-08 09:43:00.220 UTC [35] WARNING:  no usable system locales were found
postgres-1  | performing post-bootstrap initialization ... ok
postgres-1  | initdb: warning: enabling "trust" authentication for local connections
postgres-1  | initdb: hint: You can change this by editing pg_hba.conf or using the option -A, or --auth-local and --auth-host, the next time you run initdb.
postgres-1  | syncing data to disk ... ok
postgres-1  |
postgres-1  |
postgres-1  | Success. You can now start the database server using:
postgres-1  |
postgres-1  |     pg_ctl -D /var/lib/postgresql/data -l logfile start
postgres-1  |
postgres-1  | waiting for server to start....2026-12-08 09:43:04.499 UTC [47] LOG:  starting PostgreSQL 16.15 on x86_64-pc-linux-musl, compiled by gcc (Alpine 15.2.0) 15.2.0, 64-bit
postgres-1  | 2026-12-08 09:43:04.501 UTC [47] LOG:  listening on Unix socket "/var/run/postgresql/.s.PGSQL.5432"
postgres-1  | 2026-12-08 09:43:04.506 UTC [50] LOG:  database system was shut down at 2026-12-08 09:43:04 UTC
postgres-1  | 2026-12-08 09:43:04.511 UTC [47] LOG:  database system is ready to accept connections
postgres-1  |  done
postgres-1  | server started
postgres-1  | CREATE DATABASE
postgres-1  |
postgres-1  |
postgres-1  | /usr/local/bin/docker-entrypoint.sh: ignoring /docker-entrypoint-initdb.d/*
postgres-1  |
postgres-1  | waiting for server to shut down....2026-12-08 09:43:04.650 UTC [47] LOG:  received fast shutdown request
postgres-1  | 2026-12-08 09:43:04.651 UTC [47] LOG:  aborting any active transactions
postgres-1  | 2026-12-08 09:43:04.654 UTC [47] LOG:  background worker "logical replication launcher" (PID 53) exited with exit code 1
postgres-1  | 2026-12-08 09:43:04.654 UTC [48] LOG:  shutting down
postgres-1  | 2026-12-08 09:43:04.655 UTC [48] LOG:  checkpoint starting: shutdown immediate
postgres-1  | 2026-12-08 09:43:04.700 UTC [48] LOG:  checkpoint complete: wrote 926 buffers (5.7%); 0 WAL file(s) added, 0 removed, 0 recycled; write=0.025 s, sync=0.016 s, total=0.047 s; sync files=301, longest=0.005 s, average=0.001 s; distance=4283 kB, estimate=4283 kB; lsn=0/1925D58, redo lsn=0/1925D58
postgres-1  | 2026-12-08 09:43:04.707 UTC [47] LOG:  database system is shut down
postgres-1  |  done
postgres-1  | server stopped
postgres-1  |
postgres-1  | PostgreSQL init process complete; ready for start up.
postgres-1  |
postgres-1  | 2026-12-08 09:43:04.772 UTC [1] LOG:  starting PostgreSQL 16.15 on x86_64-pc-linux-musl, compiled by gcc (Alpine 15.2.0) 15.2.0, 64-bit
postgres-1  | 2026-12-08 09:43:04.772 UTC [1] LOG:  listening on IPv4 address "0.0.0.0", port 5432
postgres-1  | 2026-12-08 09:43:04.772 UTC [1] LOG:  listening on IPv6 address "::", port 5432
postgres-1  | 2026-12-08 09:43:04.775 UTC [1] LOG:  listening on Unix socket "/var/run/postgresql/.s.PGSQL.5432"
postgres-1  | 2026-12-08 09:43:04.779 UTC [63] LOG:  database system was shut down at 2026-12-08 09:43:04 UTC
postgres-1  | 2026-12-08 09:43:04.783 UTC [1] LOG:  database system is ready to accept connections
backend-1   |
backend-1   | > pcshop-backend@1.0.0 dev
backend-1   | > tsx watch src/server.ts
backend-1   |
Error response from daemon: failed to create task for container: failed to create shim task: OCI runtime create failed: runc create failed: unable to start container process: error during container init: error mounting "/host_mnt/home/max/IdeaProjects/pcshop/observability/prometheus/prometheus.yml" to rootfs at "/etc/prometheus/prometheus.yml": create mountpoint for /etc/prometheus/prometheus.yml mount: cannot create subdirectories in "/var/lib/docker/rootfs/overlayfs/a366aea5aa46c64bedc10a3ffaed2965b52f1f39d5b2adedc16026062c2714c9/etc/prometheus/prometheus.yml": not a directory: unknown: Are you trying to mount a directory onto a file (or vice-versa)? Check if the specified host path exists and is the expected type