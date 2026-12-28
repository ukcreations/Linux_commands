const CATEGORIES = [
  {
    id: 'files',
    name: '~/bin/files.sh',
    label: 'Files & Navigation',
    color: 'var(--text-bright-green)',
    hex: '#56d364',
    commands: [
      { cmd: 'ls', desc: 'List directory contents with permissions, sizes, and timestamps.', ex: 'ls -lah' },
      { cmd: 'cd', desc: 'Change the current working directory.', ex: 'cd /var/log' },
      { cmd: 'pwd', desc: 'Print the full path of the current working directory.', ex: 'pwd' },
      { cmd: 'mkdir', desc: 'Create new directories, including parent directories.', ex: 'mkdir -p app/src/utils' },
      { cmd: 'rmdir', desc: 'Remove empty directories.', ex: 'rmdir empty_dir' },
      { cmd: 'cp', desc: 'Copy files or directories recursively.', ex: 'cp -r src/ backup/' },
      { cmd: 'mv', desc: 'Move or rename files and directories.', ex: 'mv old.txt new.txt' },
      { cmd: 'rm', desc: 'Remove files or directories (use -rf with caution).', ex: 'rm -rf build/' },
      { cmd: 'touch', desc: 'Create an empty file or update its access/modification timestamps.', ex: 'touch .env' },
      { cmd: 'ln', desc: 'Create hard or symbolic (soft) links between files.', ex: 'ln -s /opt/app/bin /usr/local/bin/app' },
      { cmd: 'unlink', desc: 'Call the unlink function to remove a specified file.', ex: 'unlink old_link' },
      { cmd: 'find', desc: 'Search for files and directories by name, size, time, or type.', ex: 'find . -name "*.log" -mtime -7' },
      { cmd: 'fd', desc: 'Fast, user-friendly alternative to find.', ex: 'fd -e ts src/' },
      { cmd: 'locate', desc: 'Find files quickly using a prebuilt filename database.', ex: 'locate nginx.conf' },
      { cmd: 'updatedb', desc: 'Update the database used by locate.', ex: 'sudo updatedb' },
      { cmd: 'tree', desc: 'Display directory structure as an indented tree.', ex: 'tree -L 2 -a' },
      { cmd: 'stat', desc: 'Display detailed file or filesystem status (inodes, blocks, times).', ex: 'stat config.yaml' },
      { cmd: 'file', desc: 'Determine a file’s type by inspecting its contents.', ex: 'file /usr/bin/python3' },
      { cmd: 'basename', desc: 'Strip directory and suffix from filenames.', ex: 'basename /usr/local/bin/node' },
      { cmd: 'dirname', desc: 'Strip last component from file name.', ex: 'dirname /etc/nginx/nginx.conf' },
      { cmd: 'realpath', desc: 'Resolve and print the absolute canonical path of a file.', ex: 'realpath ./script.sh' },
      { cmd: 'readlink', desc: 'Print resolved symbolic links or canonical file names.', ex: 'readlink -f /usr/bin/python' },
      { cmd: 'which', desc: 'Locate a command binary in $PATH.', ex: 'which git' },
      { cmd: 'whereis', desc: 'Locate binary, source, and manual page files for a command.', ex: 'whereis python3' },
      { cmd: 'type', desc: 'Display information about command type (builtin, alias, file).', ex: 'type -a python' },
      { cmd: 'shred', desc: 'Overwrite a file repeatedly to hide its contents before deleting.', ex: 'shred -u secret.txt' },
      { cmd: 'truncate', desc: 'Shrink or extend the size of a file to the specified size.', ex: 'truncate -s 0 app.log' },
      { cmd: 'install', desc: 'Copy files and set attributes/permissions in one step.', ex: 'install -m 755 script.sh /usr/local/bin/' },
      { cmd: 'mktemp', desc: 'Create a temporary file or directory safely.', ex: 'mktemp -d' },
      { cmd: 'pushd', desc: 'Save current directory onto stack and change to new directory.', ex: 'pushd /etc/nginx' },
      { cmd: 'popd', desc: 'Remove top directory from stack and cd back to it.', ex: 'popd' },
      { cmd: 'dirs', desc: 'Display the list of currently remembered directories.', ex: 'dirs -v' },
      { cmd: 'pathchk', desc: 'Check whether file names are valid or portable.', ex: 'pathchk -p my_file.txt' }
    ]
  },
  {
    id: 'text',
    name: '~/bin/streams.awk',
    label: 'Text & Streams',
    color: 'var(--text-cyan)',
    hex: '#58a6ff',
    commands: [
      { cmd: 'cat', desc: 'Concatenate and print file contents to standard output.', ex: 'cat /etc/hosts' },
      { cmd: 'bat', desc: 'Cat clone with syntax highlighting and git integration.', ex: 'bat app.js' },
      { cmd: 'tac', desc: 'Concatenate and print files in reverse (last line first).', ex: 'tac app.log' },
      { cmd: 'nl', desc: 'Number lines of files.', ex: 'nl -ba script.sh' },
      { cmd: 'less', desc: 'View file contents one page at a time with search and scroll.', ex: 'less +G app.log' },
      { cmd: 'more', desc: 'Basic pager for viewing text one screen at a time.', ex: 'more README.md' },
      { cmd: 'head', desc: 'Output the first N lines of a file (default 10).', ex: 'head -n 20 data.csv' },
      { cmd: 'tail', desc: 'Output the last N lines of a file; -f follows live updates.', ex: 'tail -f /var/log/syslog' },
      { cmd: 'grep', desc: 'Search text using regular expressions.', ex: 'grep -rn "ERROR" ./logs' },
      { cmd: 'rg', desc: 'Ripgrep: ultra-fast recursive text search respecting .gitignore.', ex: 'rg "TODO" src/' },
      { cmd: 'sed', desc: 'Stream editor for filtering and transforming text.', ex: 'sed -i "s/foo/bar/g" file.txt' },
      { cmd: 'awk', desc: 'Pattern scanning and column-based text processing language.', ex: "awk '{print $1, $3}' access.log" },
      { cmd: 'cut', desc: 'Extract specific columns or byte ranges from each line.', ex: 'cut -d: -f1 /etc/passwd' },
      { cmd: 'paste', desc: 'Merge lines of files side by side.', ex: 'paste file1.txt file2.txt' },
      { cmd: 'join', desc: 'Join lines of two files on a common field.', ex: 'join a.txt b.txt' },
      { cmd: 'sort', desc: 'Sort lines of text alphabetically or numerically.', ex: 'sort -nr counts.txt' },
      { cmd: 'uniq', desc: 'Filter or count repeated adjacent lines (usually after sort).', ex: 'sort ips.txt | uniq -c' },
      { cmd: 'wc', desc: 'Count lines, words, and bytes in files or streams.', ex: 'wc -l *.py' },
      { cmd: 'tr', desc: 'Translate or delete characters from standard input.', ex: "tr 'a-z' 'A-Z' < file.txt" },
      { cmd: 'diff', desc: 'Compare files line by line.', ex: 'diff -u old.conf new.conf' },
      { cmd: 'cmp', desc: 'Compare two files byte by byte.', ex: 'cmp -l file1.bin file2.bin' },
      { cmd: 'comm', desc: 'Compare two sorted files line by line.', ex: 'comm -12 a.txt b.txt' },
      { cmd: 'patch', desc: 'Apply a diff file to an original file.', ex: 'patch -p1 < fix.patch' },
      { cmd: 'tee', desc: 'Read from stdin and write to both stdout and files.', ex: 'make | tee build.log' },
      { cmd: 'jq', desc: 'Lightweight command-line JSON processor.', ex: 'jq ".items[0].name" data.json' },
      { cmd: 'yq', desc: 'Portable command-line YAML/JSON/XML processor.', ex: 'yq ".services" docker-compose.yml' },
      { cmd: 'xargs', desc: 'Build and execute command lines from standard input.', ex: 'find . -name "*.tmp" | xargs rm' },
      { cmd: 'split', desc: 'Split a file into fixed-size pieces.', ex: 'split -l 1000 big.log part_' },
      { cmd: 'csplit', desc: 'Split a file into sections determined by context lines.', ex: 'csplit log.txt /---/ {*}' },
      { cmd: 'rev', desc: 'Reverse lines characterwise.', ex: 'echo "linux" | rev' },
      { cmd: 'fold', desc: 'Wrap each input line to fit in specified width.', ex: 'fold -w 80 -s notes.txt' },
      { cmd: 'fmt', desc: 'Simple optimal text formatter.', ex: 'fmt -w 72 draft.txt' },
      { cmd: 'column', desc: 'Format input into neat aligned columns.', ex: 'cat data.csv | column -t -s,' },
      { cmd: 'strings', desc: 'Print the sequences of printable characters in binary files.', ex: 'strings /usr/bin/ls | head' },
      { cmd: 'hexdump', desc: 'Display file contents in hexadecimal, decimal, octal, or ASCII.', ex: 'hexdump -C binary.dat | head' },
      { cmd: 'xxd', desc: 'Make a hexdump or convert hex back to binary.', ex: 'xxd -l 64 firmware.bin' },
      { cmd: 'iconv', desc: 'Convert text from one character encoding to another.', ex: 'iconv -f ISO-8859-1 -t UTF-8 in.txt' },
      { cmd: 'dos2unix', desc: 'Convert DOS/Windows CRLF line endings to Unix LF.', ex: 'dos2unix script.sh' },
      { cmd: 'expand', desc: 'Convert tabs to spaces in text files.', ex: 'expand -t 4 code.py' },
      { cmd: 'shuf', desc: 'Generate random permutations of lines.', ex: 'shuf -n 5 names.txt' }
    ]
  },
  {
    id: 'process',
    name: '/proc/monitor',
    label: 'Processes & Performance',
    color: 'var(--text-amber)',
    hex: '#d29922',
    commands: [
      { cmd: 'ps', desc: 'Report a snapshot of current running processes.', ex: 'ps aux | grep node' },
      { cmd: 'top', desc: 'Display real-time system summary and running processes.', ex: 'top -o %MEM' },
      { cmd: 'htop', desc: 'Interactive process viewer with CPU/memory bars and tree view.', ex: 'htop' },
      { cmd: 'btop', desc: 'Modern resource monitor for CPU, memory, disks, and network.', ex: 'btop' },
      { cmd: 'kill', desc: 'Send a signal (default TERM) to a process by PID.', ex: 'kill -9 14820' },
      { cmd: 'pkill', desc: 'Signal processes based on name or attributes.', ex: 'pkill -f python3' },
      { cmd: 'pgrep', desc: 'Look up processes based on name and return their PIDs.', ex: 'pgrep -a nginx' },
      { cmd: 'killall', desc: 'Terminate all processes matching a given name.', ex: 'killall nginx' },
      { cmd: 'pidof', desc: 'Find the process ID of a running program.', ex: 'pidof sshd' },
      { cmd: 'bg', desc: 'Resume a suspended job in the background.', ex: 'bg %1' },
      { cmd: 'fg', desc: 'Bring a background job to the foreground.', ex: 'fg %1' },
      { cmd: 'jobs', desc: 'List active jobs in the current shell session.', ex: 'jobs -l' },
      { cmd: 'nohup', desc: 'Run a command immune to hangups after terminal exit.', ex: 'nohup ./server.sh &' },
      { cmd: 'disown', desc: 'Remove a job from the shell’s active job table.', ex: 'disown -h %1' },
      { cmd: 'nice', desc: 'Run a program with modified scheduling priority.', ex: 'nice -n 10 ./heavy_task' },
      { cmd: 'renice', desc: 'Alter priority of already running processes.', ex: 'sudo renice -n -5 -p 1234' },
      { cmd: 'ionice', desc: 'Set or get process I/O scheduling class and priority.', ex: 'ionice -c 3 ./backup.sh' },
      { cmd: 'taskset', desc: 'Set or retrieve a process’s CPU affinity.', ex: 'taskset -c 0,1 ./worker' },
      { cmd: 'watch', desc: 'Execute a program periodically and show output fullscreen.', ex: 'watch -n 2 df -h' },
      { cmd: 'lsof', desc: 'List open files and the processes using them (including sockets).', ex: 'lsof -i :8080' },
      { cmd: 'fuser', desc: 'Identify processes using files or sockets.', ex: 'fuser -v /mnt/usb' },
      { cmd: 'strace', desc: 'Trace system calls and signals of a process.', ex: 'strace -p 1234' },
      { cmd: 'ltrace', desc: 'Trace library calls of a dynamically linked program.', ex: 'ltrace ./my_app' },
      { cmd: 'time', desc: 'Measure real, user, and sys execution time of a command.', ex: 'time npm run build' },
      { cmd: 'timeout', desc: 'Run a command with a time limit.', ex: 'timeout 10s ./slow_script.sh' },
      { cmd: 'pstree', desc: 'Display running processes as a tree.', ex: 'pstree -p' },
      { cmd: 'ulimit', desc: 'Get and set user limits (open files, stack size, processes).', ex: 'ulimit -a' },
      { cmd: 'mpstat', desc: 'Report processors related statistics.', ex: 'mpstat -P ALL 1' },
      { cmd: 'sar', desc: 'Collect, report, or save system activity information.', ex: 'sar -u 1 5' },
      { cmd: 'iotop', desc: 'Simple top-like I/O monitor per process.', ex: 'sudo iotop -o' },
      { cmd: 'glances', desc: 'Cross-platform curses-based system monitoring tool.', ex: 'glances' },
      { cmd: 'perf', desc: 'Linux profiling with performance counters.', ex: 'sudo perf top' },
      { cmd: 'valgrind', desc: 'Memory debugging, leak detection, and profiling suite.', ex: 'valgrind --leak-check=full ./app' },
      { cmd: 'gdb', desc: 'The GNU Project Debugger for C/C++/Rust binaries.', ex: 'gdb ./a.out' }
    ]
  },
  {
    id: 'network',
    name: '/etc/net/sockets',
    label: 'Networking & Remote',
    color: 'var(--text-violet)',
    hex: '#bc8cff',
    commands: [
      { cmd: 'ip', desc: 'Show or manipulate routing, network devices, and addresses.', ex: 'ip addr show' },
      { cmd: 'ss', desc: 'Inspect active sockets, listening ports, and TCP states.', ex: 'ss -tulnp' },
      { cmd: 'netstat', desc: 'Legacy tool to print network connections and routing tables.', ex: 'netstat -tulnp' },
      { cmd: 'ping', desc: 'Send ICMP ECHO_REQUEST packets to test host reachability.', ex: 'ping -c 4 1.1.1.1' },
      { cmd: 'curl', desc: 'Transfer data from or to a server over HTTP, FTP, etc.', ex: 'curl -sI https://example.com' },
      { cmd: 'wget', desc: 'Non-interactive network downloader for files and mirrors.', ex: 'wget -c https://example.com/file.iso' },
      { cmd: 'http', desc: 'HTTPie: human-friendly CLI HTTP client.', ex: 'http GET https://api.github.com' },
      { cmd: 'ssh', desc: 'Open an encrypted remote shell session.', ex: 'ssh -i ~/.ssh/id_ed25519 user@host' },
      { cmd: 'scp', desc: 'Securely copy files between hosts over SSH.', ex: 'scp app.tar.gz user@host:/tmp/' },
      { cmd: 'sftp', desc: 'Interactive file transfer program over SSH.', ex: 'sftp user@host' },
      { cmd: 'rsync', desc: 'Fast, incremental file synchronization locally or over SSH.', ex: 'rsync -avz --progress src/ host:/dst/' },
      { cmd: 'dig', desc: 'Query DNS servers for A, AAAA, MX, TXT, and NS records.', ex: 'dig +short example.com' },
      { cmd: 'nslookup', desc: 'Query Internet name servers interactively.', ex: 'nslookup example.com' },
      { cmd: 'host', desc: 'Simple DNS lookup utility.', ex: 'host -t MX gmail.com' },
      { cmd: 'whois', desc: 'Client for the whois directory service (domain registration info).', ex: 'whois example.com' },
      { cmd: 'traceroute', desc: 'Print the route packets take to a network host.', ex: 'traceroute 8.8.8.8' },
      { cmd: 'tracepath', desc: 'Trace path to a network host discovering MTU along this path.', ex: 'tracepath 1.1.1.1' },
      { cmd: 'mtr', desc: 'Combines ping and traceroute into a live network diagnostic tool.', ex: 'mtr 1.1.1.1' },
      { cmd: 'nc', desc: 'Netcat: read and write data across TCP/UDP connections.', ex: 'nc -zv localhost 5432' },
      { cmd: 'socat', desc: 'Multipurpose relay for bidirectional data transfer.', ex: 'socat TCP-LISTEN:8080,fork TCP:localhost:3000' },
      { cmd: 'nmap', desc: 'Network exploration tool and security/port scanner.', ex: 'nmap -sV 192.168.1.0/24' },
      { cmd: 'tcpdump', desc: 'Capture and analyze network packets on an interface.', ex: 'sudo tcpdump -i eth0 port 80' },
      { cmd: 'tshark', desc: 'Dump and analyze network traffic (Wireshark CLI).', ex: 'sudo tshark -i eth0 -c 50' },
      { cmd: 'nmcli', desc: 'Command-line client for NetworkManager.', ex: 'nmcli device wifi list' },
      { cmd: 'ethtool', desc: 'Query or control network driver and hardware settings.', ex: 'ethtool eth0' },
      { cmd: 'iw', desc: 'Show/manipulate wireless devices and their configuration.', ex: 'iw dev wlan0 link' },
      { cmd: 'arp', desc: 'Manipulate or display the system ARP cache.', ex: 'arp -a' },
      { cmd: 'route', desc: 'Show or manipulate the IP routing table (legacy).', ex: 'route -n' },
      { cmd: 'wg', desc: 'Configure and inspect WireGuard VPN interfaces.', ex: 'sudo wg show' },
      { cmd: 'iftop', desc: 'Display bandwidth usage on an interface by host.', ex: 'sudo iftop -i eth0' },
      { cmd: 'nethogs', desc: 'Net top tool grouping bandwidth by process.', ex: 'sudo nethogs' },
      { cmd: 'iperf3', desc: 'Perform network throughput and bandwidth tests.', ex: 'iperf3 -c server.local' },
      { cmd: 'resolvectl', desc: 'Resolve domain names, IPv4/IPv6 addresses via systemd-resolved.', ex: 'resolvectl status' },
      { cmd: 'sshfs', desc: 'Mount a remote directory over SSH as a local filesystem.', ex: 'sshfs user@host:/srv ~/remote' },
      { cmd: 'rclone', desc: 'Sync files and directories to/from cloud storage providers.', ex: 'rclone sync ./docs remote:backup' }
    ]
  },
  {
    id: 'perms',
    name: '/etc/shadow.acl',
    label: 'Users & Permissions',
    color: 'var(--text-rose)',
    hex: '#f85149',
    commands: [
      { cmd: 'chmod', desc: 'Change file mode bits (read, write, execute permissions).', ex: 'chmod +x deploy.sh' },
      { cmd: 'chown', desc: 'Change file owner and group.', ex: 'sudo chown -R www-data:www-data /var/www' },
      { cmd: 'chgrp', desc: 'Change group ownership of files.', ex: 'chgrp developers project/' },
      { cmd: 'getfacl', desc: 'Get file access control lists (ACLs).', ex: 'getfacl /srv/shared' },
      { cmd: 'setfacl', desc: 'Set file access control lists (ACLs).', ex: 'setfacl -m u:alice:rw file.txt' },
      { cmd: 'chattr', desc: 'Change file attributes on a Linux file system (e.g., immutable).', ex: 'sudo chattr +i important.conf' },
      { cmd: 'lsattr', desc: 'List file attributes on a Linux second extended file system.', ex: 'lsattr important.conf' },
      { cmd: 'sudo', desc: 'Execute a command as another user (typically root).', ex: 'sudo apt update' },
      { cmd: 'su', desc: 'Switch user identity or open a login shell as another user.', ex: 'su - postgres' },
      { cmd: 'visudo', desc: 'Safely edit the /etc/sudoers file with syntax checking.', ex: 'sudo visudo' },
      { cmd: 'whoami', desc: 'Print the effective username of the current user.', ex: 'whoami' },
      { cmd: 'id', desc: 'Print user and group IDs (UID, GID, groups).', ex: 'id' },
      { cmd: 'groups', desc: 'Print the groups a user is in.', ex: 'groups $USER' },
      { cmd: 'useradd', desc: 'Create a new user account.', ex: 'sudo useradd -m -s /bin/bash dev' },
      { cmd: 'usermod', desc: 'Modify a user account (e.g., add to docker group).', ex: 'sudo usermod -aG docker $USER' },
      { cmd: 'userdel', desc: 'Delete a user account and optionally their home directory.', ex: 'sudo userdel -r olduser' },
      { cmd: 'groupadd', desc: 'Create a new group.', ex: 'sudo groupadd devops' },
      { cmd: 'groupdel', desc: 'Delete a group.', ex: 'sudo groupdel oldgroup' },
      { cmd: 'passwd', desc: 'Update a user’s authentication password.', ex: 'passwd' },
      { cmd: 'chage', desc: 'Change user password expiry information.', ex: 'sudo chage -l $USER' },
      { cmd: 'umask', desc: 'Set default permission mask for newly created files.', ex: 'umask 022' },
      { cmd: 'who', desc: 'Show who is currently logged into the system.', ex: 'who -a' },
      { cmd: 'w', desc: 'Show who is logged on and what they are doing.', ex: 'w' },
      { cmd: 'last', desc: 'Show listing of last logged in users.', ex: 'last -n 10' },
      { cmd: 'lastlog', desc: 'Report the most recent login of all users.', ex: 'lastlog' }
    ]
  },
  {
    id: 'storage',
    name: '/dev/nvme0n1',
    label: 'Storage & Memory',
    color: 'var(--text-green)',
    hex: '#3fb950',
    commands: [
      { cmd: 'df', desc: 'Report filesystem disk space usage.', ex: 'df -hT' },
      { cmd: 'du', desc: 'Estimate file and directory space usage.', ex: 'du -sh * | sort -h' },
      { cmd: 'ncdu', desc: 'Interactive ncurses disk usage analyzer.', ex: 'ncdu /var' },
      { cmd: 'lsblk', desc: 'List block devices (disks, partitions, mountpoints).', ex: 'lsblk -f' },
      { cmd: 'blkid', desc: 'Locate and print block device attributes (UUID, TYPE).', ex: 'sudo blkid' },
      { cmd: 'mount', desc: 'Mount a filesystem to a directory.', ex: 'sudo mount /dev/sdb1 /mnt/data' },
      { cmd: 'umount', desc: 'Unmount a mounted filesystem.', ex: 'sudo umount /mnt/data' },
      { cmd: 'findmnt', desc: 'List all mounted filesystems in a tree.', ex: 'findmnt' },
      { cmd: 'fdisk', desc: 'Manipulate disk partition tables.', ex: 'sudo fdisk -l' },
      { cmd: 'parted', desc: 'Partition manipulation program supporting GPT and MBR.', ex: 'sudo parted -l' },
      { cmd: 'mkfs', desc: 'Build a Linux filesystem on a device.', ex: 'sudo mkfs.ext4 /dev/sdb1' },
      { cmd: 'fsck', desc: 'Check and repair a Linux filesystem.', ex: 'sudo fsck /dev/sdb1' },
      { cmd: 'tune2fs', desc: 'Adjust tunable filesystem parameters on ext2/ext3/ext4.', ex: 'sudo tune2fs -l /dev/sda1' },
      { cmd: 'dd', desc: 'Convert and copy raw data blocks (disk images, USBs).', ex: 'sudo dd if=os.iso of=/dev/sdb bs=4M status=progress' },
      { cmd: 'hdparm', desc: 'Get/set SATA/IDE device parameters and test read speed.', ex: 'sudo hdparm -Tt /dev/sda' },
      { cmd: 'smartctl', desc: 'Control and monitor storage systems using S.M.A.R.T.', ex: 'sudo smartctl -a /dev/nvme0n1' },
      { cmd: 'lvs', desc: 'Display information about LVM logical volumes.', ex: 'sudo lvs' },
      { cmd: 'vgs', desc: 'Display information about LVM volume groups.', ex: 'sudo vgs' },
      { cmd: 'pvs', desc: 'Display information about LVM physical volumes.', ex: 'sudo pvs' },
      { cmd: 'btrfs', desc: 'Control a Btrfs filesystem (subvolumes, snapshots, scrub).', ex: 'sudo btrfs filesystem df /' },
      { cmd: 'free', desc: 'Display amount of free and used memory and swap.', ex: 'free -h' },
      { cmd: 'vmstat', desc: 'Report virtual memory, processes, and CPU activity.', ex: 'vmstat 1 5' },
      { cmd: 'iostat', desc: 'Report CPU and input/output statistics for devices.', ex: 'iostat -xz 1' },
      { cmd: 'swapon', desc: 'Enable devices and files for paging and swapping.', ex: 'swapon --show' },
      { cmd: 'swapoff', desc: 'Disable devices and files for paging and swapping.', ex: 'sudo swapoff -a' },
      { cmd: 'sync', desc: 'Flush filesystem buffers to disk.', ex: 'sync' },
      { cmd: 'wipefs', desc: 'Wipe filesystem, raid, or partition-table signatures.', ex: 'sudo wipefs -a /dev/sdb' },
      { cmd: 'losetup', desc: 'Set up and control loop devices (mount .iso/.img files).', ex: 'sudo losetup -fP disk.img' },
      { cmd: 'cryptsetup', desc: 'Manage plain dm-crypt and LUKS encrypted volumes.', ex: 'sudo cryptsetup luksOpen /dev/sdb1 vault' },
      { cmd: 'zpool', desc: 'Configure ZFS storage pools.', ex: 'sudo zpool status' },
      { cmd: 'zfs', desc: 'Configure ZFS file systems and snapshots.', ex: 'sudo zfs list' }
    ]
  },
  {
    id: 'archives',
    name: '~/tmp/archive.tar',
    label: 'Archives & Compression',
    color: 'var(--text-cyan)',
    hex: '#58a6ff',
    commands: [
      { cmd: 'tar', desc: 'Create, inspect, or extract tape archives (.tar, .tar.gz).', ex: 'tar -czvf backup.tar.gz ./data' },
      { cmd: 'gzip', desc: 'Compress or expand files using Lempel-Ziv coding.', ex: 'gzip -k app.log' },
      { cmd: 'gunzip', desc: 'Decompress .gz files.', ex: 'gunzip app.log.gz' },
      { cmd: 'zcat', desc: 'Print compressed .gz file contents without extracting.', ex: 'zcat syslog.2.gz | grep err' },
      { cmd: 'zgrep', desc: 'Search possibly compressed files for a regular expression.', ex: 'zgrep "timeout" /var/log/syslog*.gz' },
      { cmd: 'zip', desc: 'Package and compress files into a .zip archive.', ex: 'zip -r dist.zip dist/' },
      { cmd: 'unzip', desc: 'List, test, and extract compressed files from a .zip.', ex: 'unzip archive.zip -d ./out' },
      { cmd: 'xz', desc: 'High-ratio compression/decompression utility.', ex: 'xz -d image.img.xz' },
      { cmd: 'bzip2', desc: 'Block-sorting file compressor (.bz2).', ex: 'bzip2 -dk file.bz2' },
      { cmd: 'bunzip2', desc: 'Decompress .bz2 files.', ex: 'bunzip2 archive.tar.bz2' },
      { cmd: '7z', desc: 'High-compression archiver supporting 7z, zip, tar, rar.', ex: '7z x archive.7z' },
      { cmd: 'zstd', desc: 'Fast real-time compression algorithm by Meta.', ex: 'zstd -d archive.tar.zst' },
      { cmd: 'cpio', desc: 'Copy files to and from archives (used in initramfs/RPM).', ex: 'cpio -idmv < initrd.img' }
    ]
  },
  {
    id: 'systemd',
    name: '/sbin/systemd',
    label: 'Systemd & Kernel',
    color: 'var(--text-amber)',
    hex: '#d29922',
    commands: [
      { cmd: 'systemctl', desc: 'Control the systemd system and service manager.', ex: 'sudo systemctl restart nginx' },
      { cmd: 'journalctl', desc: 'Query and display logs from the systemd journal.', ex: 'journalctl -u docker -f' },
      { cmd: 'systemd-analyze', desc: 'Analyze system boot-up performance.', ex: 'systemd-analyze blame' },
      { cmd: 'loginctl', desc: 'Control the systemd login manager and user sessions.', ex: 'loginctl list-sessions' },
      { cmd: 'dmesg', desc: 'Print or control the kernel ring buffer messages.', ex: 'dmesg -T | tail -n 30' },
      { cmd: 'uname', desc: 'Print system and kernel information.', ex: 'uname -a' },
      { cmd: 'hostnamectl', desc: 'Query and change the system hostname.', ex: 'hostnamectl' },
      { cmd: 'timedatectl', desc: 'Query and change system clock and timezone settings.', ex: 'timedatectl status' },
      { cmd: 'localectl', desc: 'Query and change system locale and keyboard layout.', ex: 'localectl status' },
      { cmd: 'uptime', desc: 'Show how long the system has been running and load averages.', ex: 'uptime' },
      { cmd: 'sysctl', desc: 'Configure kernel parameters at runtime.', ex: 'sysctl -a | grep ip_forward' },
      { cmd: 'lsmod', desc: 'Show the status of modules in the Linux Kernel.', ex: 'lsmod | grep nvidia' },
      { cmd: 'modprobe', desc: 'Add and remove modules from the Linux Kernel.', ex: 'sudo modprobe wireguard' },
      { cmd: 'modinfo', desc: 'Show information about a Linux Kernel module.', ex: 'modinfo ext4' },
      { cmd: 'rmmod', desc: 'Simple program to remove a module from the Linux Kernel.', ex: 'sudo rmmod pcspkr' },
      { cmd: 'grub-mkconfig', desc: 'Generate a GRUB bootloader configuration file.', ex: 'sudo grub-mkconfig -o /boot/grub/grub.cfg' },
      { cmd: 'udevadm', desc: 'udev management tool for device events and rules.', ex: 'udevadm info -q all -n /dev/sda' },
      { cmd: 'chroot', desc: 'Run command or interactive shell with special root directory.', ex: 'sudo chroot /mnt /bin/bash' },
      { cmd: 'nsenter', desc: 'Run program with namespaces of other processes.', ex: 'sudo nsenter -t 1234 -a bash' },
      { cmd: 'unshare', desc: 'Run program in new Linux namespaces.', ex: 'unshare --mount --pid --fork bash' },
      { cmd: 'reboot', desc: 'Reboot the machine cleanly.', ex: 'sudo reboot' },
      { cmd: 'shutdown', desc: 'Halt, power-off, or reboot the machine.', ex: 'sudo shutdown -h now' }
    ]
  },
  {
    id: 'security',
    name: '/etc/ssl/sec.conf',
    label: 'Security & Crypto',
    color: 'var(--text-rose)',
    hex: '#f85149',
    commands: [
      { cmd: 'ufw', desc: 'Uncomplicated Firewall: manage netfilter rules easily.', ex: 'sudo ufw allow 443/tcp' },
      { cmd: 'firewall-cmd', desc: 'Firewalld command-line client (RHEL/Fedora).', ex: 'sudo firewall-cmd --list-all' },
      { cmd: 'iptables', desc: 'Administration tool for IPv4 packet filtering and NAT.', ex: 'sudo iptables -L -n -v' },
      { cmd: 'nft', desc: 'Modern Linux packet classification framework (nftables).', ex: 'sudo nft list ruleset' },
      { cmd: 'openssl', desc: 'Cryptography and SSL/TLS toolkit.', ex: 'openssl rand -hex 32' },
      { cmd: 'ssh-keygen', desc: 'Generate, manage, and convert authentication keys for SSH.', ex: 'ssh-keygen -t ed25519' },
      { cmd: 'ssh-copy-id', desc: 'Install your public key on a remote server’s authorized_keys.', ex: 'ssh-copy-id user@host' },
      { cmd: 'ssh-agent', desc: 'Authentication agent that holds private keys in memory.', ex: 'eval "$(ssh-agent -s)"' },
      { cmd: 'ssh-add', desc: 'Add private key identities to the OpenSSH authentication agent.', ex: 'ssh-add ~/.ssh/id_ed25519' },
      { cmd: 'gpg', desc: 'OpenPGP encryption and signing tool.', ex: 'gpg --decrypt secret.gpg' },
      { cmd: 'sha256sum', desc: 'Compute and check SHA256 message digests.', ex: 'sha256sum ubuntu.iso' },
      { cmd: 'sha512sum', desc: 'Compute and check SHA512 message digests.', ex: 'sha512sum release.tar.gz' },
      { cmd: 'md5sum', desc: 'Compute and check MD5 message digests.', ex: 'md5sum file.tar.gz' },
      { cmd: 'base64', desc: 'Encode or decode data in Base64.', ex: 'echo "hello" | base64' },
      { cmd: 'getenforce', desc: 'Get the current mode of SELinux (Enforcing, Permissive, Disabled).', ex: 'getenforce' },
      { cmd: 'aa-status', desc: 'Display various information about current AppArmor policy.', ex: 'sudo aa-status' },
      { cmd: 'fail2ban-client', desc: 'Control Fail2Ban intrusion prevention service.', ex: 'sudo fail2ban-client status sshd' },
      { cmd: 'lynis', desc: 'Security auditing tool for Unix/Linux systems.', ex: 'sudo lynis audit system' }
    ]
  },
  {
    id: 'shell',
    name: '~/.bashrc',
    label: 'Shell & Scripting',
    color: 'var(--text-bright-green)',
    hex: '#56d364',
    commands: [
      { cmd: 'echo', desc: 'Display a line of text or variable value.', ex: 'echo $PATH' },
      { cmd: 'printf', desc: 'Format and print data (more portable than echo).', ex: 'printf "%s\\n" "$USER"' },
      { cmd: 'read', desc: 'Read a line from standard input into shell variables.', ex: 'read -p "Name: " name' },
      { cmd: 'export', desc: 'Set environment variables for child processes.', ex: 'export NODE_ENV=production' },
      { cmd: 'unset', desc: 'Remove shell variables or functions.', ex: 'unset TEMP_TOKEN' },
      { cmd: 'env', desc: 'Display or run a program in a modified environment.', ex: 'env | sort' },
      { cmd: 'printenv', desc: 'Print all or part of the environment.', ex: 'printenv HOME' },
      { cmd: 'alias', desc: 'Create a shortcut for a command.', ex: "alias ll='ls -lah'" },
      { cmd: 'unalias', desc: 'Remove an alias definition.', ex: 'unalias ll' },
      { cmd: 'source', desc: 'Execute commands from a file in the current shell.', ex: 'source ~/.bashrc' },
      { cmd: 'eval', desc: 'Construct command by concatenating arguments and executing.', ex: 'eval "$(dircolors)"' },
      { cmd: 'exec', desc: 'Replace the current shell process with a given command.', ex: 'exec zsh' },
      { cmd: 'set', desc: 'Set or unset shell options and positional parameters.', ex: 'set -euo pipefail' },
      { cmd: 'history', desc: 'Display or manipulate the command history list.', ex: 'history | grep docker' },
      { cmd: 'clear', desc: 'Clear the terminal screen.', ex: 'clear' },
      { cmd: 'reset', desc: 'Reinitialize the terminal when display is corrupted.', ex: 'reset' },
      { cmd: 'xclip', desc: 'Command line interface to X11 clipboard.', ex: 'cat key.pub | xclip -sel clip' },
      { cmd: 'wl-copy', desc: 'Copy content to the Wayland clipboard.', ex: 'echo "hi" | wl-copy' },
      { cmd: 'sleep', desc: 'Delay for a specified amount of time.', ex: 'sleep 5' },
      { cmd: 'date', desc: 'Print or set the system date and time.', ex: 'date -u +"%Y-%m-%dT%H:%M:%SZ"' },
      { cmd: 'cal', desc: 'Display a calendar in the terminal.', ex: 'cal -3' },
      { cmd: 'bc', desc: 'An arbitrary precision calculator language.', ex: 'echo "scale=2; 22/7" | bc' },
      { cmd: 'seq', desc: 'Print a sequence of numbers.', ex: 'seq 1 2 10' },
      { cmd: 'yes', desc: 'Output a string repeatedly until killed.', ex: 'yes | head -n 5' },
      { cmd: 'man', desc: 'Display the built-in reference manual for any command.', ex: 'man rsync' },
      { cmd: 'tldr', desc: 'Simplified, community-driven man pages with examples.', ex: 'tldr tar' },
      { cmd: 'apropos', desc: 'Search manual page names and descriptions by keyword.', ex: 'apropos firewall' }
    ]
  },
  {
    id: 'hardware',
    name: '/sys/devices',
    label: 'Hardware & Diagnostics',
    color: 'var(--text-cyan)',
    hex: '#58a6ff',
    commands: [
      { cmd: 'lscpu', desc: 'Display information about the CPU architecture.', ex: 'lscpu' },
      { cmd: 'nproc', desc: 'Print the number of processing units available.', ex: 'nproc' },
      { cmd: 'lshw', desc: 'List detailed hardware configuration of the machine.', ex: 'sudo lshw -short' },
      { cmd: 'lspci', desc: 'List all PCI devices (GPUs, network cards, controllers).', ex: 'lspci -nnk' },
      { cmd: 'lsusb', desc: 'List USB buses and connected devices.', ex: 'lsusb' },
      { cmd: 'dmidecode', desc: 'Dump computer’s DMI/SMBIOS table (BIOS, RAM, serials).', ex: 'sudo dmidecode -t memory' },
      { cmd: 'sensors', desc: 'Print hardware temperature and fan speed readings.', ex: 'sensors' },
      { cmd: 'acpi', desc: 'Show battery status and other ACPI information.', ex: 'acpi -V' },
      { cmd: 'upower', desc: 'Command-line interface for UPower power/battery daemon.', ex: 'upower -i /org/freedesktop/UPower/devices/battery_BAT0' },
      { cmd: 'xrandr', desc: 'Query and configure screen resolution and multi-monitor layout.', ex: 'xrandr --output DP-1 --mode 3840x2160' },
      { cmd: 'inxi', desc: 'Full-featured system information script.', ex: 'inxi -Fxz' },
      { cmd: 'neofetch', desc: 'Display system info alongside OS ASCII logo.', ex: 'neofetch' },
      { cmd: 'fastfetch', desc: 'Fast, actively maintained system info tool.', ex: 'fastfetch' }
    ]
  },
  {
    id: 'devtools',
    name: '~/dev/ops.sh',
    label: 'Packages, Git & DevOps',
    color: 'var(--text-violet)',
    hex: '#bc8cff',
    commands: [
      { cmd: 'apt', desc: 'Debian/Ubuntu package manager for installing and updating.', ex: 'sudo apt update && sudo apt install -y git' },
      { cmd: 'apt-cache', desc: 'Query the APT package cache.', ex: 'apt-cache search ripgrep' },
      { cmd: 'dpkg', desc: 'Low-level Debian package manager (.deb files).', ex: 'sudo dpkg -i package.deb' },
      { cmd: 'dnf', desc: 'Fedora/RHEL package manager.', ex: 'sudo dnf install htop' },
      { cmd: 'rpm', desc: 'Low-level RPM package manager.', ex: 'rpm -qa | grep kernel' },
      { cmd: 'pacman', desc: 'Arch Linux package manager.', ex: 'sudo pacman -Syu' },
      { cmd: 'yay', desc: 'AUR helper and pacman wrapper for Arch Linux.', ex: 'yay -Syu' },
      { cmd: 'zypper', desc: 'openSUSE command-line package manager.', ex: 'sudo zypper refresh' },
      { cmd: 'apk', desc: 'Alpine Linux package management tool.', ex: 'apk add --no-cache curl' },
      { cmd: 'snap', desc: 'Manage Snap universal Linux packages.', ex: 'sudo snap list' },
      { cmd: 'flatpak', desc: 'Manage sandboxed desktop applications on Linux.', ex: 'flatpak update' },
      { cmd: 'docker', desc: 'Build, ship, and run containers.', ex: 'docker ps -a' },
      { cmd: 'podman', desc: 'Daemonless container engine compatible with Docker CLI.', ex: 'podman run --rm -it alpine sh' },
      { cmd: 'kubectl', desc: 'Command-line tool for controlling Kubernetes clusters.', ex: 'kubectl get pods -A' },
      { cmd: 'helm', desc: 'The Kubernetes package manager.', ex: 'helm list -A' },
      { cmd: 'git', desc: 'Distributed version control system.', ex: 'git status -sb' },
      { cmd: 'gh', desc: 'GitHub official CLI for PRs, issues, and repos.', ex: 'gh pr status' },
      { cmd: 'tmux', desc: 'Terminal multiplexer for persistent split-pane sessions.', ex: 'tmux new -s work' },
      { cmd: 'screen', desc: 'Full-screen window manager that multiplexes a physical terminal.', ex: 'screen -r session_name' },
      { cmd: 'vim', desc: 'Ubiquitous modal text editor.', ex: 'vim +120 app.js' },
      { cmd: 'nvim', desc: 'Neovim: hyperextensible Vim-based text editor.', ex: 'nvim .' },
      { cmd: 'nano', desc: 'Simple, beginner-friendly terminal text editor.', ex: 'nano /etc/hosts' },
      { cmd: 'crontab', desc: 'Maintain scheduled cron jobs for a user.', ex: 'crontab -e' },
      { cmd: 'at', desc: 'Queue, examine, or delete jobs for later one-time execution.', ex: 'echo "./backup.sh" | at 02:00' },
      { cmd: 'make', desc: 'GNU Make: automate building executables from Makefiles.', ex: 'make -j$(nproc)' },
      { cmd: 'gcc', desc: 'GNU Compiler Collection for C/C++.', ex: 'gcc -O2 -Wall main.c -o app' },
      { cmd: 'ldd', desc: 'Print shared object dependencies of an executable.', ex: 'ldd /usr/bin/git' },
      { cmd: 'objdump', desc: 'Display information from object files and disassembly.', ex: 'objdump -d ./a.out | head' },
      { cmd: 'zellij', desc: 'Modern terminal workspace and multiplexer.', ex: 'zellij' },
      { cmd: 'journalctl', desc: 'Inspect systemd unit logs with filtering.', ex: 'journalctl -xe' }
    ]
  }
];

// Pair 12 categories into 6 vertical tmux columns (2 panes per column, last pane includes ASCII art)
const COLUMN_PAIRS = [
  [0, 6],
  [1, 7],
  [2, 8],
  [3, 9],
  [4, 10],
  [5, 11]
];

const gridEl = document.getElementById('tmuxGrid');
const searchInput = document.getElementById('searchInput');
const themeBtn = document.getElementById('themeBtn');
const zenBtn = document.getElementById('zenBtn');
const livelyBtn = document.getElementById('livelyBtn');
const exportBtn = document.getElementById('exportBtn');

const THEMES = ['phosphor', 'tokyo', 'catppuccin', 'gruvbox', 'nord'];
let themeIdx = 0;

function applyTheme(name) {
  const valid = THEMES.includes(name) ? name : 'phosphor';
  themeIdx = THEMES.indexOf(valid);
  if (valid === 'phosphor') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = valid;
  }
  if (themeBtn) {
    themeBtn.textContent = `[THEME: ${valid.toUpperCase()}]`;
  }
}

function setZenMode(enabled) {
  document.body.classList.toggle('is-zen', Boolean(enabled));
  if (zenBtn) {
    zenBtn.textContent = enabled ? '[ZEN: ON]' : '[ZEN]';
  }
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    themeIdx = (themeIdx + 1) % THEMES.length;
    applyTheme(THEMES[themeIdx]);
  });
}

if (zenBtn) {
  zenBtn.addEventListener('click', () => {
    setZenMode(!document.body.classList.contains('is-zen'));
  });
}

/* Lively Wallpaper Customizer Hook */
window.livelyPropertyListener = function (name, val) {
  if (name === 'theme') {
    applyTheme(THEMES[Number(val)] || 'phosphor');
  }
  if (name === 'zenMode') {
    setZenMode(Boolean(val));
  }
};
const cmdTotalEl = document.getElementById('cmdTotal');
const tooltipEl = document.getElementById('tooltip');
const tooltipCmd = document.getElementById('tooltipCmd');
const tooltipCat = document.getElementById('tooltipCat');
const tooltipDesc = document.getElementById('tooltipDesc');
const tooltipExample = document.getElementById('tooltipExample');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 1600);
}

function positionTooltip(x, y) {
  const pad = 12;
  const rect = tooltipEl.getBoundingClientRect();
  let left = x + 14;
  let top = y + 16;

  if (left + rect.width > window.innerWidth - pad) {
    left = Math.max(pad, x - rect.width - 14);
  }
  if (top + rect.height > window.innerHeight - pad) {
    top = Math.max(pad, y - rect.height - 14);
  }

  tooltipEl.style.left = '0px';
  tooltipEl.style.top = '0px';
  tooltipEl.style.transform = `translate3d(${left}px, ${top}px, 0)`;
}

function showTooltip(item, cat, e) {
  tooltipCmd.textContent = item.cmd;
  tooltipCmd.style.color = cat.color;
  tooltipCat.textContent = cat.label;
  tooltipDesc.textContent = item.desc;
  tooltipExample.textContent = `$ ${item.ex}`;
  tooltipEl.setAttribute('aria-hidden', 'false');
  tooltipEl.classList.add('is-visible');

  if (e && typeof e.clientX === 'number') {
    positionTooltip(e.clientX, e.clientY);
  } else if (e && e.target) {
    const r = e.target.getBoundingClientRect();
    positionTooltip(r.left, r.bottom);
  }
}

function hideTooltip() {
  tooltipEl.classList.remove('is-visible');
  tooltipEl.setAttribute('aria-hidden', 'true');
}

function createPane(cat) {
  const pane = document.createElement('section');
  pane.className = 'pane';
  pane.style.setProperty('--pane-accent', cat.color);

  const head = document.createElement('div');
  head.className = 'pane-head';

  const title = document.createElement('span');
  title.className = 'pane-title';
  title.textContent = cat.name;

  const meta = document.createElement('span');
  meta.className = 'pane-meta';
  meta.textContent = `[${cat.label}]`;

  head.appendChild(title);
  head.appendChild(meta);

  const lines = document.createElement('div');
  lines.className = 'code-lines';

  cat.commands.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cmd-line';
    btn.dataset.cmd = item.cmd.toLowerCase();
    btn.dataset.desc = item.desc.toLowerCase();

    const ln = document.createElement('span');
    ln.className = 'ln';
    ln.textContent = String(idx + 1).padStart(2, '0');

    const kw = document.createElement('span');
    kw.className = 'kw';
    kw.textContent = item.cmd;

    const arg = document.createElement('span');
    arg.className = 'arg';
    const rawArg = item.ex.replace(item.cmd, '').trim() || `# ${item.desc.slice(0, 32)}`;
    rawArg.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      const span = document.createElement('span');
      if (/^--?[A-Za-z0-9]/.test(part)) {
        span.className = 'tok-flag';
      } else if (/^["'].*["']$/.test(part)) {
        span.className = 'tok-str';
      } else if (part.includes('/') || part.startsWith('~') || part.startsWith('$')) {
        span.className = 'tok-path';
      }
      span.textContent = part;
      arg.appendChild(span);
    });

    btn.appendChild(ln);
    btn.appendChild(kw);
    btn.appendChild(arg);

    btn.addEventListener('mouseenter', (e) => showTooltip(item, cat, e));
    btn.addEventListener('mousemove', (e) => positionTooltip(e.clientX, e.clientY));
    btn.addEventListener('mouseleave', hideTooltip);
    btn.addEventListener('focus', (e) => showTooltip(item, cat, e));
    btn.addEventListener('blur', hideTooltip);

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(item.ex);
        showToast(`Copied: ${item.ex}`);
      } catch {
        showToast(`$ ${item.ex}`);
      }
    });

    lines.appendChild(btn);
  });

  pane.appendChild(head);
  pane.appendChild(lines);
  return pane;
}

function createAsciiPane() {
  const box = document.createElement('aside');
  box.className = 'ascii-pane';
  box.innerHTML = `<div class="ascii-art">       /\\
      /  \\
     / /\\ \\
    / /  \\ \\
   / /    \\ \\
  /_/      \\_\\</div><div class="sys-kv">Clock:  <span id="liveClock">--:--:--</span>
Res:    <span>3840x2160</span>
Mode:   <span>interactive-hover</span></div><div class="spotlight"><span class="spotlight-label">SPOTLIGHT:</span> <span id="spotlightText">Loading...</span></div>`;

  const clockEl = box.querySelector('#liveClock');
  const spotlightEl = box.querySelector('#spotlightText');
  const allCmds = CATEGORIES.flatMap((c) => c.commands);

  function updateClock() {
    if (clockEl) {
      clockEl.textContent = new Date().toLocaleTimeString([], { hour12: false });
    }
  }
  function updateSpotlight() {
    if (spotlightEl && allCmds.length) {
      const pick = allCmds[Math.floor(Math.random() * allCmds.length)];
      spotlightEl.textContent = `${pick.cmd} — ${pick.desc}`;
    }
  }
  updateClock();
  updateSpotlight();
  setInterval(updateClock, 1000);
  setInterval(updateSpotlight, 12000);

  return box;
}

function renderGrid() {
  const fragment = document.createDocumentFragment();
  let total = 0;

  COLUMN_PAIRS.forEach(([topIdx, botIdx], colIdx) => {
    const col = document.createElement('div');
    col.className = 'tmux-col';

    const topCat = CATEGORIES[topIdx];
    const botCat = CATEGORIES[botIdx];
    total += topCat.commands.length + botCat.commands.length;

    col.appendChild(createPane(topCat));
    col.appendChild(createPane(botCat));

    if (colIdx === COLUMN_PAIRS.length - 1) {
      col.appendChild(createAsciiPane());
    }

    fragment.appendChild(col);
  });

  gridEl.appendChild(fragment);
  cmdTotalEl.textContent = `${total} commands loaded`;
}

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  const lines = gridEl.querySelectorAll('.cmd-line');
  let visible = 0;

  lines.forEach((line) => {
    const match = !q || line.dataset.cmd.includes(q) || line.dataset.desc.includes(q);
    line.classList.toggle('is-hidden', !match);
    if (match) visible += 1;
  });

  cmdTotalEl.textContent = `${visible} commands shown`;
});

document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  }
});

/* Minimal Zero-Dependency ZIP Builder (Store method) for 1-Click Lively Wallpaper Download */
function createZipBlob(files) {
  const encoder = new TextEncoder();
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    crcTable[n] = c >>> 0;
  }

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i += 1) {
      crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  const localParts = [];
  const centralParts = [];
  let offset = 0;

  files.forEach(({ name, content }) => {
    const nameBytes = encoder.encode(name);
    const dataBytes = encoder.encode(content);
    const crc = crc32(dataBytes);

    const localHeader = new ArrayBuffer(30 + nameBytes.length);
    const lv = new DataView(localHeader);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    new Uint8Array(localHeader, 30).set(nameBytes);

    const centralHeader = new ArrayBuffer(46 + nameBytes.length);
    const cv = new DataView(centralHeader);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    new Uint8Array(centralHeader, 46).set(nameBytes);

    localParts.push(new Uint8Array(localHeader), dataBytes);
    centralParts.push(new Uint8Array(centralHeader));
    offset += localHeader.byteLength + dataBytes.length;
  });

  const centralSize = centralParts.reduce((sum, p) => sum + p.length, 0);
  const endRecord = new ArrayBuffer(22);
  const ev = new DataView(endRecord);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, new Uint8Array(endRecord)], {
    type: 'application/zip'
  });
}

livelyBtn.addEventListener('click', async () => {
  try {
    const [htmlRes, cssRes, asciiRes, jsRes, livelyRes, propsRes] = await Promise.all([
      fetch('index.html'),
      fetch('styles.css'),
      fetch('ascii-bg.js'),
      fetch('app.js'),
      fetch('LivelyInfo.json'),
      fetch('LivelyProperties.json')
    ]);
    const [htmlText, cssText, asciiText, jsText, livelyText, propsText] = await Promise.all([
      htmlRes.text(),
      cssRes.text(),
      asciiRes.text(),
      jsRes.text(),
      livelyRes.text(),
      propsRes.text()
    ]);

    const blob = createZipBlob([
      { name: 'index.html', content: htmlText },
      { name: 'styles.css', content: cssText },
      { name: 'ascii-bg.js', content: asciiText },
      { name: 'app.js', content: jsText },
      { name: 'LivelyInfo.json', content: livelyText },
      { name: 'LivelyProperties.json', content: propsText }
    ]);

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'linux-commands-lively-wallpaper.zip';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    showToast('Downloaded Lively .zip! Drag & drop into Lively Wallpaper.');
  } catch {
    showToast('Open via local/GitHub server to bundle .zip, or drag LivelyInfo.json + index.html.');
  }
});

/* Export dense 3840x2160 (4K) tmux-matrix PNG wallpaper */
exportBtn.addEventListener('click', () => {
  const W = 3840;
  const H = 2160;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Pitch-black terminal void
  ctx.fillStyle = '#050806';
  ctx.fillRect(0, 0, W, H);

  // Top WM Bar
  ctx.fillStyle = '#0a0f0c';
  ctx.fillRect(0, 0, W, 40);
  ctx.strokeStyle = '#16241b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 40);
  ctx.lineTo(W, 40);
  ctx.stroke();

  ctx.fillStyle = '#56d364';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillText('[linux@4k:~]', 24, 26);
  ctx.fillStyle = '#5a7864';
  ctx.font = '400 16px "JetBrains Mono", monospace';
  ctx.fillText('0:files  1:text  2:proc  3:net  4:perms  5:disk  6:sys  7:sec  8:dev', 190, 26);

  // 6 Vertical Columns
  const colCount = 6;
  const colW = W / colCount;
  const topY = 40;
  const botY = H - 34;

  COLUMN_PAIRS.forEach(([topIdx, botIdx], c) => {
    const x = c * colW;

    if (c > 0) {
      ctx.strokeStyle = '#16241b';
      ctx.beginPath();
      ctx.moveTo(x, topY);
      ctx.lineTo(x, botY);
      ctx.stroke();
    }

    const cats = [CATEGORIES[topIdx], CATEGORIES[botIdx]];
    let curY = topY + 24;

    cats.forEach((cat, pIdx) => {
      if (pIdx > 0) {
        curY += 8;
        ctx.strokeStyle = '#16241b';
        ctx.beginPath();
        ctx.moveTo(x, curY);
        ctx.lineTo(x + colW, curY);
        ctx.stroke();
        curY += 22;
      }

      // Pane Header
      ctx.fillStyle = cat.hex;
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillText(cat.name, x + 16, curY);

      ctx.fillStyle = '#4d6456';
      ctx.font = '400 14px "JetBrains Mono", monospace';
      ctx.fillText(`[${cat.label}]`, x + 280, curY);
      curY += 24;

      // Command Lines
      cat.commands.forEach((item, i) => {
        const lnStr = String(i + 1).padStart(2, '0');
        ctx.fillStyle = '#4d6456';
        ctx.font = '400 15px "JetBrains Mono", monospace';
        ctx.fillText(lnStr, x + 16, curY);

        ctx.fillStyle = cat.hex;
        ctx.font = '700 16px "JetBrains Mono", monospace';
        ctx.fillText(item.cmd, x + 50, curY);

        const cmdW = ctx.measureText(item.cmd).width;
        const argText = item.ex.replace(item.cmd, '').trim() || `# ${item.desc.slice(0, 22)}`;
        ctx.fillStyle = '#5a7864';
        ctx.font = '400 14px "JetBrains Mono", monospace';
        ctx.fillText(argText.slice(0, 28), x + 62 + cmdW, curY);

        curY += 22.5;
      });
    });

    // ASCII Arch/Linux logo in bottom-right column
    if (c === colCount - 1) {
      const asciiLines = [
        '       /\\',
        '      /  \\',
        '     / /\\ \\',
        '    / /  \\ \\',
        '   / /    \\ \\',
        '  /_/      \\_\\'
      ];
      let ay = botY - 210;
      ctx.fillStyle = '#56d364';
      ctx.font = '700 19px "JetBrains Mono", monospace';
      asciiLines.forEach((line) => {
        ctx.fillText(line, x + 36, ay);
        ay += 22;
      });
      ctx.fillStyle = '#58a6ff';
      ctx.font = '400 16px "JetBrains Mono", monospace';
      ctx.fillText('OS: Linux 4K Reference | 3840x2160', x + 36, ay + 20);
    }
  });

  // Bottom Tmux Statusline
  ctx.fillStyle = '#0a0f0c';
  ctx.fillRect(0, botY, W, 34);
  ctx.fillStyle = '#3fb950';
  ctx.fillRect(16, botY + 5, 84, 24);
  ctx.fillStyle = '#030504';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillText('NORMAL', 26, botY + 22);

  const link = document.createElement('a');
  link.download = 'linux-commands-4k-tmux-wallpaper.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('Exported 3840×2160 4K PNG!');
});

/* Ambient 60fps Phosphor Particle & Data-Stream Background */
(function initBackgroundAnimation() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];
  let streams = [];
  let mouse = { x: -9999, y: -9999 };
  const GLYPHS = '01abcdef$/>#*|';

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    const particleCount = Math.min(75, Math.floor((width * height) / 28000));
    particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.8,
      hue: Math.random() > 0.35 ? '86, 211, 100' : '88, 166, 255'
    }));

    const streamCols = Math.min(48, Math.floor(width / 46));
    streams = Array.from({ length: streamCols }, (_, i) => ({
      x: (i + 0.5) * (width / streamCols),
      y: Math.random() * height,
      speed: 0.45 + Math.random() * 0.85,
      len: 8 + Math.floor(Math.random() * 12),
      char: GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
    }));
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  resize();

  let frame = 0;
  function tick() {
    frame += 1;
    ctx.clearRect(0, 0, width, height);

    const styles = getComputedStyle(document.documentElement);
    const pRgb = styles.getPropertyValue('--particle-rgb').trim() || '86, 211, 100';
    const altRgb = styles.getPropertyValue('--particle-alt-rgb').trim() || '88, 166, 255';

    // Subtle cursor / idle ambient glow
    const glowX = mouse.x > 0 ? mouse.x : width * (0.5 + 0.25 * Math.sin(frame * 0.008));
    const glowY = mouse.y > 0 ? mouse.y : height * (0.5 + 0.2 * Math.cos(frame * 0.006));
    const grad = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, 420);
    grad.addColorStop(0, `rgba(${pRgb}, 0.22)`);
    grad.addColorStop(0.5, `rgba(${altRgb}, 0.09)`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Wide-spread animated ASCII Tux & Windows art in background
    const ascii = window.ASCII_BG;
    if (ascii && ascii.cells) {
      const cellW = (width * 0.92) / ascii.cols;
      const cellH = (height * 0.88) / ascii.rows;
      const offX = width * 0.04;
      const offY = height * 0.07;
      const fontSize = Math.max(10, Math.floor(Math.min(cellW * 1.35, cellH * 0.95)));
      ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;

      const STREAM_CH = ['~', ':', '*', '=', '.', 'o'];
      for (let i = 0; i < ascii.cells.length; i += 1) {
        const [cx, cy, ch, type] = ascii.cells[i];
        const px = offX + cx * cellW;
        let py = offY + cy * cellH;
        let drawCh = ch;

        if (type === 'y') {
          // Animate the yellow stream arc (x between 42 and 90, y between 20 and 48)
          const isStream = cx >= 42 && cx <= 90 && cy >= 20 && cy <= 48;
          if (isStream) {
            const wave = Math.sin(frame * 0.16 - cx * 0.35);
            const alpha = 0.32 + 0.36 * (0.5 + 0.5 * wave);
            ctx.fillStyle = `rgba(250, 204, 21, ${alpha.toFixed(2)})`;
            if (wave > 0.55) {
              drawCh = STREAM_CH[(cx + Math.floor(frame / 4)) % STREAM_CH.length];
            }
            py += Math.sin(frame * 0.12 + cx * 0.4) * 2.5;
          } else {
            ctx.fillStyle = 'rgba(250, 204, 21, 0.38)';
          }
        } else if (type === 'b') {
          const pulse = 0.30 + 0.14 * Math.sin(frame * 0.05 + cx * 0.15 + cy * 0.2);
          ctx.fillStyle = `rgba(56, 189, 248, ${pulse.toFixed(2)})`;
        } else {
          const shimmer = 0.22 + 0.10 * Math.sin(frame * 0.04 + cy * 0.18);
          ctx.fillStyle = `rgba(226, 232, 240, ${shimmer.toFixed(2)})`;
        }

        ctx.fillText(drawCh, px, py);
      }
    }

    // Falling phosphor matrix glyphs with trail
    ctx.font = '13px "JetBrains Mono", monospace';
    streams.forEach((s) => {
      s.y += s.speed * 1.4;
      if (s.y > height + 180) {
        s.y = -40;
        s.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      if (frame % 14 === 0 && Math.random() > 0.6) {
        s.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      ctx.fillStyle = `rgba(${pRgb}, 0.48)`;
      ctx.fillText(s.char, s.x, s.y);
      ctx.fillStyle = `rgba(${pRgb}, 0.24)`;
      ctx.fillText(s.char, s.x, s.y - 18);
      ctx.fillStyle = `rgba(${pRgb}, 0.1)`;
      ctx.fillText(s.char, s.x, s.y - 36);
    });

    // Drifting constellation nodes & links
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx * 1.4;
      p.y += p.vy * 1.4;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      const nodeRgb = p.hue === '86, 211, 100' ? pRgb : altRgb;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 1.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${nodeRgb}, 0.55)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 160) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${pRgb}, ${(1 - dist / 160) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();

/* Typewriter Intro in Top Bar */
(function initTypewriter() {
  const el = document.getElementById('typewriterText');
  if (!el) return;
  const text = 'Linux Command Matrix · 310+ Commands · Hover to Inspect · Click to Copy';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = text;
    return;
  }
  let idx = 0;
  function typeNext() {
    if (idx <= text.length) {
      el.textContent = text.slice(0, idx);
      idx += 1;
      setTimeout(typeNext, 28);
    }
  }
  typeNext();
})();

renderGrid();
