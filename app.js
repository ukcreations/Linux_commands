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
      { cmd: 'find', desc: 'Search for files and directories by name, size, time, or type.', ex: 'find . -name "*.log" -mtime -7' },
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
      { cmd: 'shred', desc: 'Overwrite a file repeatedly to hide its contents before deleting.', ex: 'shred -u secret.txt' },
      { cmd: 'install', desc: 'Copy files and set attributes/permissions in one step.', ex: 'install -m 755 script.sh /usr/local/bin/' }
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
      { cmd: 'tac', desc: 'Concatenate and print files in reverse (last line first).', ex: 'tac app.log' },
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
      { cmd: 'comm', desc: 'Compare two sorted files line by line.', ex: 'comm -12 a.txt b.txt' },
      { cmd: 'tee', desc: 'Read from stdin and write to both stdout and files.', ex: 'make | tee build.log' },
      { cmd: 'jq', desc: 'Lightweight command-line JSON processor.', ex: 'jq ".items[0].name" data.json' },
      { cmd: 'xargs', desc: 'Build and execute command lines from standard input.', ex: 'find . -name "*.tmp" | xargs rm' },
      { cmd: 'rev', desc: 'Reverse lines characterwise.', ex: 'echo "linux" | rev' },
      { cmd: 'fold', desc: 'Wrap each input line to fit in specified width.', ex: 'fold -w 80 -s notes.txt' },
      { cmd: 'column', desc: 'Format input into neat aligned columns.', ex: 'cat data.csv | column -t -s,' }
    ]
  },
  {
    id: 'process',
    name: '/proc/monitor',
    label: 'Processes & Jobs',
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
      { cmd: 'bg', desc: 'Resume a suspended job in the background.', ex: 'bg %1' },
      { cmd: 'fg', desc: 'Bring a background job to the foreground.', ex: 'fg %1' },
      { cmd: 'jobs', desc: 'List active jobs in the current shell session.', ex: 'jobs -l' },
      { cmd: 'nohup', desc: 'Run a command immune to hangups after terminal exit.', ex: 'nohup ./server.sh &' },
      { cmd: 'nice', desc: 'Run a program with modified scheduling priority.', ex: 'nice -n 10 ./heavy_task' },
      { cmd: 'renice', desc: 'Alter priority of already running processes.', ex: 'sudo renice -n -5 -p 1234' },
      { cmd: 'watch', desc: 'Execute a program periodically and show output fullscreen.', ex: 'watch -n 2 df -h' },
      { cmd: 'lsof', desc: 'List open files and the processes using them (including sockets).', ex: 'lsof -i :8080' },
      { cmd: 'strace', desc: 'Trace system calls and signals of a process.', ex: 'strace -p 1234' },
      { cmd: 'time', desc: 'Measure real, user, and sys execution time of a command.', ex: 'time npm run build' },
      { cmd: 'timeout', desc: 'Run a command with a time limit.', ex: 'timeout 10s ./slow_script.sh' },
      { cmd: 'pstree', desc: 'Display running processes as a tree.', ex: 'pstree -p' }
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
      { cmd: 'ping', desc: 'Send ICMP ECHO_REQUEST packets to test host reachability.', ex: 'ping -c 4 1.1.1.1' },
      { cmd: 'curl', desc: 'Transfer data from or to a server over HTTP, FTP, etc.', ex: 'curl -sI https://example.com' },
      { cmd: 'wget', desc: 'Non-interactive network downloader for files and mirrors.', ex: 'wget -c https://example.com/file.iso' },
      { cmd: 'ssh', desc: 'Open an encrypted remote shell session.', ex: 'ssh -i ~/.ssh/id_ed25519 user@host' },
      { cmd: 'scp', desc: 'Securely copy files between hosts over SSH.', ex: 'scp app.tar.gz user@host:/tmp/' },
      { cmd: 'sftp', desc: 'Interactive file transfer program over SSH.', ex: 'sftp user@host' },
      { cmd: 'rsync', desc: 'Fast, incremental file synchronization locally or over SSH.', ex: 'rsync -avz --progress src/ host:/dst/' },
      { cmd: 'dig', desc: 'Query DNS servers for A, AAAA, MX, TXT, and NS records.', ex: 'dig +short example.com' },
      { cmd: 'nslookup', desc: 'Query Internet name servers interactively.', ex: 'nslookup example.com' },
      { cmd: 'host', desc: 'Simple DNS lookup utility.', ex: 'host -t MX gmail.com' },
      { cmd: 'traceroute', desc: 'Print the route packets take to a network host.', ex: 'traceroute 8.8.8.8' },
      { cmd: 'mtr', desc: 'Combines ping and traceroute into a live network diagnostic tool.', ex: 'mtr 1.1.1.1' },
      { cmd: 'nc', desc: 'Netcat: read and write data across TCP/UDP connections.', ex: 'nc -zv localhost 5432' },
      { cmd: 'nmap', desc: 'Network exploration tool and security/port scanner.', ex: 'nmap -sV 192.168.1.0/24' },
      { cmd: 'tcpdump', desc: 'Capture and analyze network packets on an interface.', ex: 'sudo tcpdump -i eth0 port 80' },
      { cmd: 'nmcli', desc: 'Command-line client for NetworkManager.', ex: 'nmcli device wifi list' },
      { cmd: 'ethtool', desc: 'Query or control network driver and hardware settings.', ex: 'ethtool eth0' },
      { cmd: 'arp', desc: 'Manipulate or display the system ARP cache.', ex: 'arp -a' }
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
      { cmd: 'sudo', desc: 'Execute a command as another user (typically root).', ex: 'sudo apt update' },
      { cmd: 'su', desc: 'Switch user identity or open a login shell as another user.', ex: 'su - postgres' },
      { cmd: 'whoami', desc: 'Print the effective username of the current user.', ex: 'whoami' },
      { cmd: 'id', desc: 'Print user and group IDs (UID, GID, groups).', ex: 'id' },
      { cmd: 'groups', desc: 'Print the groups a user is in.', ex: 'groups $USER' },
      { cmd: 'useradd', desc: 'Create a new user account.', ex: 'sudo useradd -m -s /bin/bash dev' },
      { cmd: 'usermod', desc: 'Modify a user account (e.g., add to docker group).', ex: 'sudo usermod -aG docker $USER' },
      { cmd: 'userdel', desc: 'Delete a user account and optionally their home directory.', ex: 'sudo userdel -r olduser' },
      { cmd: 'groupadd', desc: 'Create a new group.', ex: 'sudo groupadd devops' },
      { cmd: 'passwd', desc: 'Update a user’s authentication password.', ex: 'passwd' },
      { cmd: 'chage', desc: 'Change user password expiry information.', ex: 'sudo chage -l $USER' },
      { cmd: 'umask', desc: 'Set default permission mask for newly created files.', ex: 'umask 022' },
      { cmd: 'who', desc: 'Show who is currently logged into the system.', ex: 'who -a' },
      { cmd: 'w', desc: 'Show who is logged on and what they are doing.', ex: 'w' },
      { cmd: 'last', desc: 'Show listing of last logged in users.', ex: 'last -n 10' }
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
      { cmd: 'lsblk', desc: 'List block devices (disks, partitions, mountpoints).', ex: 'lsblk -f' },
      { cmd: 'blkid', desc: 'Locate and print block device attributes (UUID, TYPE).', ex: 'sudo blkid' },
      { cmd: 'mount', desc: 'Mount a filesystem to a directory.', ex: 'sudo mount /dev/sdb1 /mnt/data' },
      { cmd: 'umount', desc: 'Unmount a mounted filesystem.', ex: 'sudo umount /mnt/data' },
      { cmd: 'findmnt', desc: 'List all mounted filesystems in a tree.', ex: 'findmnt' },
      { cmd: 'fdisk', desc: 'Manipulate disk partition tables.', ex: 'sudo fdisk -l' },
      { cmd: 'parted', desc: 'Partition manipulation program supporting GPT and MBR.', ex: 'sudo parted -l' },
      { cmd: 'mkfs', desc: 'Build a Linux filesystem on a device.', ex: 'sudo mkfs.ext4 /dev/sdb1' },
      { cmd: 'fsck', desc: 'Check and repair a Linux filesystem.', ex: 'sudo fsck /dev/sdb1' },
      { cmd: 'dd', desc: 'Convert and copy raw data blocks (disk images, USBs).', ex: 'sudo dd if=os.iso of=/dev/sdb bs=4M status=progress' },
      { cmd: 'free', desc: 'Display amount of free and used memory and swap.', ex: 'free -h' },
      { cmd: 'vmstat', desc: 'Report virtual memory, processes, and CPU activity.', ex: 'vmstat 1 5' },
      { cmd: 'iostat', desc: 'Report CPU and input/output statistics for devices.', ex: 'iostat -xz 1' },
      { cmd: 'swapon', desc: 'Enable devices and files for paging and swapping.', ex: 'swapon --show' },
      { cmd: 'sync', desc: 'Flush filesystem buffers to disk.', ex: 'sync' }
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
      { cmd: 'zip', desc: 'Package and compress files into a .zip archive.', ex: 'zip -r dist.zip dist/' },
      { cmd: 'unzip', desc: 'List, test, and extract compressed files from a .zip.', ex: 'unzip archive.zip -d ./out' },
      { cmd: 'xz', desc: 'High-ratio compression/decompression utility.', ex: 'xz -d image.img.xz' },
      { cmd: 'bzip2', desc: 'Block-sorting file compressor (.bz2).', ex: 'bzip2 -dk file.bz2' },
      { cmd: '7z', desc: 'High-compression archiver supporting 7z, zip, tar, rar.', ex: '7z x archive.7z' },
      { cmd: 'zstd', desc: 'Fast real-time compression algorithm by Meta.', ex: 'zstd -d archive.tar.zst' }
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
      { cmd: 'dmesg', desc: 'Print or control the kernel ring buffer messages.', ex: 'dmesg -T | tail -n 30' },
      { cmd: 'uname', desc: 'Print system and kernel information.', ex: 'uname -a' },
      { cmd: 'hostnamectl', desc: 'Query and change the system hostname.', ex: 'hostnamectl' },
      { cmd: 'timedatectl', desc: 'Query and change system clock and timezone settings.', ex: 'timedatectl status' },
      { cmd: 'localectl', desc: 'Query and change system locale and keyboard layout.', ex: 'localectl status' },
      { cmd: 'uptime', desc: 'Show how long the system has been running and load averages.', ex: 'uptime' },
      { cmd: 'sysctl', desc: 'Configure kernel parameters at runtime.', ex: 'sysctl -a | grep ip_forward' },
      { cmd: 'lsmod', desc: 'Show the status of modules in the Linux Kernel.', ex: 'lsmod | grep nvidia' },
      { cmd: 'modprobe', desc: 'Add and remove modules from the Linux Kernel.', ex: 'sudo modprobe wireguard' },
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
      { cmd: 'iptables', desc: 'Administration tool for IPv4 packet filtering and NAT.', ex: 'sudo iptables -L -n -v' },
      { cmd: 'nft', desc: 'Modern Linux packet classification framework (nftables).', ex: 'sudo nft list ruleset' },
      { cmd: 'openssl', desc: 'Cryptography and SSL/TLS toolkit.', ex: 'openssl rand -hex 32' },
      { cmd: 'ssh-keygen', desc: 'Generate, manage, and convert authentication keys for SSH.', ex: 'ssh-keygen -t ed25519' },
      { cmd: 'ssh-copy-id', desc: 'Install your public key on a remote server’s authorized_keys.', ex: 'ssh-copy-id user@host' },
      { cmd: 'gpg', desc: 'OpenPGP encryption and signing tool.', ex: 'gpg --decrypt secret.gpg' },
      { cmd: 'sha256sum', desc: 'Compute and check SHA256 message digests.', ex: 'sha256sum ubuntu.iso' },
      { cmd: 'md5sum', desc: 'Compute and check MD5 message digests.', ex: 'md5sum file.tar.gz' },
      { cmd: 'base64', desc: 'Encode or decode data in Base64.', ex: 'echo "hello" | base64' },
      { cmd: 'fail2ban-client', desc: 'Control Fail2Ban intrusion prevention service.', ex: 'sudo fail2ban-client status sshd' }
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
      { cmd: 'export', desc: 'Set environment variables for child processes.', ex: 'export NODE_ENV=production' },
      { cmd: 'env', desc: 'Display or run a program in a modified environment.', ex: 'env | sort' },
      { cmd: 'alias', desc: 'Create a shortcut for a command.', ex: "alias ll='ls -lah'" },
      { cmd: 'source', desc: 'Execute commands from a file in the current shell.', ex: 'source ~/.bashrc' },
      { cmd: 'history', desc: 'Display or manipulate the command history list.', ex: 'history | grep docker' },
      { cmd: 'clear', desc: 'Clear the terminal screen.', ex: 'clear' },
      { cmd: 'xclip', desc: 'Command line interface to X11 clipboard.', ex: 'cat key.pub | xclip -sel clip' },
      { cmd: 'sleep', desc: 'Delay for a specified amount of time.', ex: 'sleep 5' },
      { cmd: 'date', desc: 'Print or set the system date and time.', ex: 'date -u +"%Y-%m-%dT%H:%M:%SZ"' },
      { cmd: 'cal', desc: 'Display a calendar in the terminal.', ex: 'cal -3' },
      { cmd: 'bc', desc: 'An arbitrary precision calculator language.', ex: 'echo "scale=2; 22/7" | bc' },
      { cmd: 'man', desc: 'Display the built-in reference manual for any command.', ex: 'man rsync' },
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
      { cmd: 'lshw', desc: 'List detailed hardware configuration of the machine.', ex: 'sudo lshw -short' },
      { cmd: 'lspci', desc: 'List all PCI devices (GPUs, network cards, controllers).', ex: 'lspci -nnk' },
      { cmd: 'lsusb', desc: 'List USB buses and connected devices.', ex: 'lsusb' },
      { cmd: 'dmidecode', desc: 'Dump computer’s DMI/SMBIOS table (BIOS, RAM, serials).', ex: 'sudo dmidecode -t memory' },
      { cmd: 'sensors', desc: 'Print hardware temperature and fan speed readings.', ex: 'sensors' },
      { cmd: 'inxi', desc: 'Full-featured system information script.', ex: 'inxi -Fxz' },
      { cmd: 'neofetch', desc: 'Display system info alongside OS ASCII logo.', ex: 'neofetch' }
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
      { cmd: 'dpkg', desc: 'Low-level Debian package manager (.deb files).', ex: 'sudo dpkg -i package.deb' },
      { cmd: 'dnf', desc: 'Fedora/RHEL package manager.', ex: 'sudo dnf install htop' },
      { cmd: 'pacman', desc: 'Arch Linux package manager.', ex: 'sudo pacman -Syu' },
      { cmd: 'snap', desc: 'Manage Snap universal Linux packages.', ex: 'sudo snap list' },
      { cmd: 'flatpak', desc: 'Manage sandboxed desktop applications on Linux.', ex: 'flatpak update' },
      { cmd: 'docker', desc: 'Build, ship, and run containers.', ex: 'docker ps -a' },
      { cmd: 'podman', desc: 'Daemonless container engine compatible with Docker CLI.', ex: 'podman run --rm -it alpine sh' },
      { cmd: 'kubectl', desc: 'Command-line tool for controlling Kubernetes clusters.', ex: 'kubectl get pods -A' },
      { cmd: 'git', desc: 'Distributed version control system.', ex: 'git status -sb' },
      { cmd: 'tmux', desc: 'Terminal multiplexer for persistent split-pane sessions.', ex: 'tmux new -s work' },
      { cmd: 'screen', desc: 'Full-screen window manager that multiplexes a physical terminal.', ex: 'screen -r session_name' },
      { cmd: 'crontab', desc: 'Maintain scheduled cron jobs for a user.', ex: 'crontab -e' },
      { cmd: 'make', desc: 'GNU Make: automate building executables from Makefiles.', ex: 'make -j$(nproc)' }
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
const exportBtn = document.getElementById('exportBtn');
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
    arg.textContent = item.ex.replace(item.cmd, '').trim() || `# ${item.desc.slice(0, 32)}`;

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
  /_/      \\_\\</div><div class="sys-kv">OS:     <span>Linux 4K Reference</span>
Shell:  <span>bash / zsh</span>
WM:     <span>tmux-matrix</span>
Res:    <span>3840x2160</span>
Mode:   <span>interactive-hover</span></div>`;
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
  ctx.fillRect(0, 0, W, 44);
  ctx.strokeStyle = '#16241b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 44);
  ctx.lineTo(W, 44);
  ctx.stroke();

  ctx.fillStyle = '#56d364';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.fillText('[linux@4k:~]', 28, 29);
  ctx.fillStyle = '#5a7864';
  ctx.font = '400 18px "JetBrains Mono", monospace';
  ctx.fillText('0:files  1:text  2:proc  3:net  4:perms  5:disk  6:sys  7:sec  8:dev', 210, 29);

  // 6 Vertical Columns
  const colCount = 6;
  const colW = W / colCount;
  const topY = 44;
  const botY = H - 38;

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
    let curY = topY + 28;

    cats.forEach((cat, pIdx) => {
      if (pIdx > 0) {
        curY += 12;
        ctx.strokeStyle = '#16241b';
        ctx.beginPath();
        ctx.moveTo(x, curY);
        ctx.lineTo(x + colW, curY);
        ctx.stroke();
        curY += 26;
      }

      // Pane Header
      ctx.fillStyle = cat.hex;
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText(cat.name, x + 18, curY);

      ctx.fillStyle = '#4d6456';
      ctx.font = '400 16px "JetBrains Mono", monospace';
      ctx.fillText(`[${cat.label}]`, x + 310, curY);
      curY += 30;

      // Command Lines
      cat.commands.forEach((item, i) => {
        const lnStr = String(i + 1).padStart(2, '0');
        ctx.fillStyle = '#4d6456';
        ctx.font = '400 17px "JetBrains Mono", monospace';
        ctx.fillText(lnStr, x + 18, curY);

        ctx.fillStyle = cat.hex;
        ctx.font = '700 18px "JetBrains Mono", monospace';
        ctx.fillText(item.cmd, x + 58, curY);

        const cmdW = ctx.measureText(item.cmd).width;
        const argText = item.ex.replace(item.cmd, '').trim() || `# ${item.desc.slice(0, 24)}`;
        ctx.fillStyle = '#5a7864';
        ctx.font = '400 16px "JetBrains Mono", monospace';
        ctx.fillText(argText.slice(0, 26), x + 72 + cmdW, curY);

        curY += 27;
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
      let ay = botY - 260;
      ctx.fillStyle = '#56d364';
      ctx.font = '700 22px "JetBrains Mono", monospace';
      asciiLines.forEach((line) => {
        ctx.fillText(line, x + 40, ay);
        ay += 26;
      });
      ctx.fillStyle = '#58a6ff';
      ctx.font = '400 18px "JetBrains Mono", monospace';
      ctx.fillText('OS: Linux 4K Reference  |  3840x2160', x + 40, ay + 24);
    }
  });

  // Bottom Tmux Statusline
  ctx.fillStyle = '#0a0f0c';
  ctx.fillRect(0, botY, W, 38);
  ctx.fillStyle = '#3fb950';
  ctx.fillRect(18, botY + 7, 92, 24);
  ctx.fillStyle = '#030504';
  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillText('NORMAL', 30, botY + 25);

  const link = document.createElement('a');
  link.download = 'linux-commands-4k-tmux-wallpaper.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('Exported 3840×2160 4K PNG!');
});

renderGrid();
