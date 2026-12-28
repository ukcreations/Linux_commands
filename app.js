const CATEGORIES = [
  {
    id: 'files',
    name: 'Files & Navigation',
    color: 'var(--accent-files)',
    hex: '#38bdf8',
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
      { cmd: 'tree', desc: 'Display directory structure as an indented tree.', ex: 'tree -L 2 -a' },
      { cmd: 'stat', desc: 'Display detailed file or filesystem status (inodes, blocks, times).', ex: 'stat config.yaml' },
      { cmd: 'file', desc: 'Determine a file’s type by inspecting its contents.', ex: 'file /usr/bin/python3' },
      { cmd: 'realpath', desc: 'Resolve and print the absolute canonical path of a file.', ex: 'realpath ./script.sh' }
    ]
  },
  {
    id: 'text',
    name: 'Text & Streams',
    color: 'var(--accent-text)',
    hex: '#34d399',
    commands: [
      { cmd: 'cat', desc: 'Concatenate and print file contents to standard output.', ex: 'cat /etc/hosts' },
      { cmd: 'less', desc: 'View file contents one page at a time with search and scroll.', ex: 'less +G app.log' },
      { cmd: 'head', desc: 'Output the first N lines of a file (default 10).', ex: 'head -n 20 data.csv' },
      { cmd: 'tail', desc: 'Output the last N lines of a file; -f follows live updates.', ex: 'tail -f /var/log/syslog' },
      { cmd: 'grep', desc: 'Search text using regular expressions.', ex: 'grep -rn "ERROR" ./logs' },
      { cmd: 'rg', desc: 'Ripgrep: ultra-fast recursive text search respecting .gitignore.', ex: 'rg "TODO" src/' },
      { cmd: 'sed', desc: 'Stream editor for filtering and transforming text.', ex: 'sed -i "s/foo/bar/g" file.txt' },
      { cmd: 'awk', desc: 'Pattern scanning and column-based text processing language.', ex: "awk '{print $1, $3}' access.log" },
      { cmd: 'cut', desc: 'Extract specific columns or byte ranges from each line.', ex: 'cut -d: -f1 /etc/passwd' },
      { cmd: 'sort', desc: 'Sort lines of text alphabetically or numerically.', ex: 'sort -nr counts.txt' },
      { cmd: 'uniq', desc: 'Filter or count repeated adjacent lines (usually after sort).', ex: 'sort ips.txt | uniq -c' },
      { cmd: 'wc', desc: 'Count lines, words, and bytes in files or streams.', ex: 'wc -l *.py' },
      { cmd: 'tr', desc: 'Translate or delete characters from standard input.', ex: "tr 'a-z' 'A-Z' < file.txt" },
      { cmd: 'diff', desc: 'Compare files line by line.', ex: 'diff -u old.conf new.conf' },
      { cmd: 'tee', desc: 'Read from stdin and write to both stdout and files.', ex: 'make | tee build.log' },
      { cmd: 'jq', desc: 'Lightweight command-line JSON processor.', ex: 'jq ".items[0].name" data.json' },
      { cmd: 'xargs', desc: 'Build and execute command lines from standard input.', ex: 'find . -name "*.tmp" | xargs rm' }
    ]
  },
  {
    id: 'process',
    name: 'Processes & Jobs',
    color: 'var(--accent-process)',
    hex: '#fbbf24',
    commands: [
      { cmd: 'ps', desc: 'Report a snapshot of current running processes.', ex: 'ps aux | grep node' },
      { cmd: 'top', desc: 'Display real-time system summary and running processes.', ex: 'top -o %MEM' },
      { cmd: 'htop', desc: 'Interactive process viewer with CPU/memory bars and tree view.', ex: 'htop' },
      { cmd: 'kill', desc: 'Send a signal (default TERM) to a process by PID.', ex: 'kill -9 14820' },
      { cmd: 'pkill', desc: 'Signal processes based on name or attributes.', ex: 'pkill -f python3' },
      { cmd: 'killall', desc: 'Terminate all processes matching a given name.', ex: 'killall nginx' },
      { cmd: 'bg', desc: 'Resume a suspended job in the background.', ex: 'bg %1' },
      { cmd: 'fg', desc: 'Bring a background job to the foreground.', ex: 'fg %1' },
      { cmd: 'jobs', desc: 'List active jobs in the current shell session.', ex: 'jobs -l' },
      { cmd: 'nohup', desc: 'Run a command immune to hangups after terminal exit.', ex: 'nohup ./server.sh &' },
      { cmd: 'nice', desc: 'Run a program with modified scheduling priority.', ex: 'nice -n 10 ./heavy_task' },
      { cmd: 'watch', desc: 'Execute a program periodically and show output fullscreen.', ex: 'watch -n 2 df -h' },
      { cmd: 'lsof', desc: 'List open files and the processes using them (including sockets).', ex: 'lsof -i :8080' },
      { cmd: 'time', desc: 'Measure real, user, and sys execution time of a command.', ex: 'time npm run build' }
    ]
  },
  {
    id: 'network',
    name: 'Networking',
    color: 'var(--accent-network)',
    hex: '#a78bfa',
    commands: [
      { cmd: 'ip', desc: 'Show or manipulate routing, network devices, and addresses.', ex: 'ip addr show' },
      { cmd: 'ss', desc: 'Inspect active sockets, listening ports, and TCP states.', ex: 'ss -tulnp' },
      { cmd: 'ping', desc: 'Send ICMP ECHO_REQUEST packets to test host reachability.', ex: 'ping -c 4 1.1.1.1' },
      { cmd: 'curl', desc: 'Transfer data from or to a server over HTTP, FTP, etc.', ex: 'curl -sI https://example.com' },
      { cmd: 'wget', desc: 'Non-interactive network downloader for files and mirrors.', ex: 'wget -c https://example.com/file.iso' },
      { cmd: 'ssh', desc: 'Open an encrypted remote shell session.', ex: 'ssh -i ~/.ssh/id_ed25519 user@host' },
      { cmd: 'scp', desc: 'Securely copy files between hosts over SSH.', ex: 'scp app.tar.gz user@host:/tmp/' },
      { cmd: 'rsync', desc: 'Fast, incremental file synchronization locally or over SSH.', ex: 'rsync -avz --progress src/ host:/dst/' },
      { cmd: 'dig', desc: 'Query DNS servers for A, AAAA, MX, TXT, and NS records.', ex: 'dig +short example.com' },
      { cmd: 'traceroute', desc: 'Print the route packets take to a network host.', ex: 'traceroute 8.8.8.8' },
      { cmd: 'nc', desc: 'Netcat: read and write data across TCP/UDP connections.', ex: 'nc -zv localhost 5432' },
      { cmd: 'ufw', desc: 'Uncomplicated Firewall: manage netfilter rules easily.', ex: 'sudo ufw allow 443/tcp' },
      { cmd: 'nmcli', desc: 'Command-line client for NetworkManager.', ex: 'nmcli device wifi list' }
    ]
  },
  {
    id: 'perms',
    name: 'Users & Permissions',
    color: 'var(--accent-perms)',
    hex: '#fb7185',
    commands: [
      { cmd: 'chmod', desc: 'Change file mode bits (read, write, execute permissions).', ex: 'chmod +x deploy.sh' },
      { cmd: 'chown', desc: 'Change file owner and group.', ex: 'sudo chown -R www-data:www-data /var/www' },
      { cmd: 'sudo', desc: 'Execute a command as another user (typically root).', ex: 'sudo apt update' },
      { cmd: 'su', desc: 'Switch user identity or open a login shell as another user.', ex: 'su - postgres' },
      { cmd: 'whoami', desc: 'Print the effective username of the current user.', ex: 'whoami' },
      { cmd: 'id', desc: 'Print user and group IDs (UID, GID, groups).', ex: 'id' },
      { cmd: 'useradd', desc: 'Create a new user account.', ex: 'sudo useradd -m -s /bin/bash dev' },
      { cmd: 'usermod', desc: 'Modify a user account (e.g., add to docker group).', ex: 'sudo usermod -aG docker $USER' },
      { cmd: 'passwd', desc: 'Update a user’s authentication password.', ex: 'passwd' },
      { cmd: 'umask', desc: 'Set default permission mask for newly created files.', ex: 'umask 022' },
      { cmd: 'who', desc: 'Show who is currently logged into the system.', ex: 'who -a' }
    ]
  },
  {
    id: 'storage',
    name: 'Storage & Memory',
    color: 'var(--accent-storage)',
    hex: '#2dd4bf',
    commands: [
      { cmd: 'df', desc: 'Report filesystem disk space usage.', ex: 'df -hT' },
      { cmd: 'du', desc: 'Estimate file and directory space usage.', ex: 'du -sh * | sort -h' },
      { cmd: 'lsblk', desc: 'List block devices (disks, partitions, mountpoints).', ex: 'lsblk -f' },
      { cmd: 'mount', desc: 'Mount a filesystem to a directory.', ex: 'sudo mount /dev/sdb1 /mnt/data' },
      { cmd: 'umount', desc: 'Unmount a mounted filesystem.', ex: 'sudo umount /mnt/data' },
      { cmd: 'fdisk', desc: 'Manipulate disk partition tables.', ex: 'sudo fdisk -l' },
      { cmd: 'mkfs', desc: 'Build a Linux filesystem on a device.', ex: 'sudo mkfs.ext4 /dev/sdb1' },
      { cmd: 'dd', desc: 'Convert and copy raw data blocks (disk images, USBs).', ex: 'sudo dd if=os.iso of=/dev/sdb bs=4M status=progress' },
      { cmd: 'free', desc: 'Display amount of free and used memory and swap.', ex: 'free -h' },
      { cmd: 'vmstat', desc: 'Report virtual memory, processes, and CPU activity.', ex: 'vmstat 1 5' }
    ]
  },
  {
    id: 'archives',
    name: 'Archives & Compression',
    color: 'var(--accent-pkg)',
    hex: '#60a5fa',
    commands: [
      { cmd: 'tar', desc: 'Create, inspect, or extract tape archives (.tar, .tar.gz).', ex: 'tar -czvf backup.tar.gz ./data' },
      { cmd: 'gzip', desc: 'Compress or expand files using Lempel-Ziv coding.', ex: 'gzip -k app.log' },
      { cmd: 'zip', desc: 'Package and compress files into a .zip archive.', ex: 'zip -r dist.zip dist/' },
      { cmd: 'unzip', desc: 'List, test, and extract compressed files from a .zip.', ex: 'unzip archive.zip -d ./out' },
      { cmd: 'xz', desc: 'High-ratio compression/decompression utility.', ex: 'xz -d image.img.xz' },
      { cmd: 'zcat', desc: 'Print compressed .gz file contents without extracting.', ex: 'zcat syslog.2.gz | grep err' }
    ]
  },
  {
    id: 'systemd',
    name: 'Systemd & Kernel',
    color: 'var(--accent-systemd)',
    hex: '#f97316',
    commands: [
      { cmd: 'systemctl', desc: 'Control the systemd system and service manager.', ex: 'sudo systemctl restart nginx' },
      { cmd: 'journalctl', desc: 'Query and display logs from the systemd journal.', ex: 'journalctl -u docker -f' },
      { cmd: 'dmesg', desc: 'Print or control the kernel ring buffer messages.', ex: 'dmesg -T | tail -n 30' },
      { cmd: 'uname', desc: 'Print system and kernel information.', ex: 'uname -a' },
      { cmd: 'hostnamectl', desc: 'Query and change the system hostname.', ex: 'hostnamectl' },
      { cmd: 'timedatectl', desc: 'Query and change system clock and timezone settings.', ex: 'timedatectl status' },
      { cmd: 'uptime', desc: 'Show how long the system has been running and load averages.', ex: 'uptime' },
      { cmd: 'reboot', desc: 'Reboot the machine cleanly.', ex: 'sudo reboot' },
      { cmd: 'shutdown', desc: 'Halt, power-off, or reboot the machine.', ex: 'sudo shutdown -h now' }
    ]
  },
  {
    id: 'devtools',
    name: 'Packages & DevOps',
    color: 'var(--accent-git)',
    hex: '#e879f9',
    commands: [
      { cmd: 'apt', desc: 'Debian/Ubuntu package manager for installing and updating.', ex: 'sudo apt update && sudo apt install -y git' },
      { cmd: 'dnf', desc: 'Fedora/RHEL package manager.', ex: 'sudo dnf install htop' },
      { cmd: 'pacman', desc: 'Arch Linux package manager.', ex: 'sudo pacman -Syu' },
      { cmd: 'docker', desc: 'Build, ship, and run containers.', ex: 'docker ps -a' },
      { cmd: 'podman', desc: 'Daemonless container engine compatible with Docker CLI.', ex: 'podman run --rm -it alpine sh' },
      { cmd: 'git', desc: 'Distributed version control system.', ex: 'git status -sb' },
      { cmd: 'tmux', desc: 'Terminal multiplexer for persistent split-pane sessions.', ex: 'tmux new -s work' },
      { cmd: 'crontab', desc: 'Maintain scheduled cron jobs for a user.', ex: 'crontab -e' },
      { cmd: 'env', desc: 'Display or run a program in a modified environment.', ex: 'env | sort' },
      { cmd: 'man', desc: 'Display the built-in reference manual for any command.', ex: 'man rsync' },
      { cmd: 'apropos', desc: 'Search manual page names and descriptions by keyword.', ex: 'apropos firewall' }
    ]
  }
];

const gridEl = document.getElementById('commandGrid');
const searchInput = document.getElementById('searchInput');
const exportBtn = document.getElementById('exportBtn');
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
  }, 1800);
}

function positionTooltip(x, y) {
  const pad = 16;
  const rect = tooltipEl.getBoundingClientRect();
  let left = x + 14;
  let top = y + 18;

  if (left + rect.width > window.innerWidth - pad) {
    left = Math.max(pad, x - rect.width - 14);
  }
  if (top + rect.height > window.innerHeight - pad) {
    top = Math.max(pad, y - rect.height - 14);
  }

  tooltipEl.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  tooltipEl.style.left = '0px';
  tooltipEl.style.top = '0px';
}

function showTooltip(item, cat, e) {
  tooltipCmd.textContent = item.cmd;
  tooltipCmd.style.color = cat.color;
  tooltipCat.textContent = cat.name;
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

function renderGrid() {
  const fragment = document.createDocumentFragment();

  CATEGORIES.forEach((cat) => {
    const panel = document.createElement('article');
    panel.className = 'category-panel';
    panel.style.setProperty('--cat-color', cat.color);
    panel.dataset.catId = cat.id;

    const header = document.createElement('div');
    header.className = 'category-header';

    const title = document.createElement('h2');
    title.className = 'category-name';
    const bar = document.createElement('span');
    bar.className = 'category-bar';
    title.appendChild(bar);
    title.appendChild(document.createTextNode(cat.name));

    const count = document.createElement('span');
    count.className = 'category-count';
    count.textContent = `${cat.commands.length}`;

    header.appendChild(title);
    header.appendChild(count);

    const list = document.createElement('div');
    list.className = 'cmd-list';

    cat.commands.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-chip';
      btn.textContent = item.cmd;
      btn.dataset.cmd = item.cmd.toLowerCase();
      btn.dataset.desc = item.desc.toLowerCase();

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
          showToast(`Command: ${item.ex}`);
        }
      });

      list.appendChild(btn);
    });

    panel.appendChild(header);
    panel.appendChild(list);
    fragment.appendChild(panel);
  });

  gridEl.appendChild(fragment);
}

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  const panels = gridEl.querySelectorAll('.category-panel');

  panels.forEach((panel) => {
    const chips = panel.querySelectorAll('.cmd-chip');
    let visibleCount = 0;

    chips.forEach((chip) => {
      const match =
        !q ||
        chip.dataset.cmd.includes(q) ||
        chip.dataset.desc.includes(q);
      chip.classList.toggle('is-hidden', !match);
      if (match) visibleCount += 1;
    });

    panel.classList.toggle('is-hidden', visibleCount === 0);
    panel.querySelector('.category-count').textContent = `${visibleCount}`;
  });
});

/* Export a crisp 3840x2160 (4K) PNG wallpaper */
exportBtn.addEventListener('click', () => {
  const W = 3840;
  const H = 2160;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#090b0e';
  ctx.fillRect(0, 0, W, H);

  // Subtle 4K grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Title
  const padX = 120;
  ctx.fillStyle = '#eef2f6';
  ctx.font = '700 64px "Space Grotesk", system-ui, sans-serif';
  ctx.fillText('Linux Command Reference', padX, 130);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '400 26px "JetBrains Mono", monospace';
  ctx.fillText('4K Desktop Cheat Sheet · 3840×2160', padX, 178);

  // Draw 3x3 category cards
  const cols = 3;
  const gapX = 48;
  const gapY = 42;
  const startY = 230;
  const cardW = (W - padX * 2 - gapX * (cols - 1)) / cols;
  const cardH = 580;

  CATEGORIES.forEach((cat, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = padX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    // Card background
    ctx.fillStyle = '#0f1318';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 18);
    ctx.fill();
    ctx.stroke();

    // Accent bar + Category Name
    ctx.fillStyle = cat.hex;
    ctx.fillRect(x + 32, y + 36, 6, 30);

    ctx.fillStyle = '#eef2f6';
    ctx.font = '600 30px "Space Grotesk", system-ui, sans-serif';
    ctx.fillText(cat.name, x + 54, y + 61);

    // Commands
    let cx = x + 32;
    let cy = y + 120;
    ctx.font = '500 24px "JetBrains Mono", monospace';

    cat.commands.forEach((item) => {
      const textW = ctx.measureText(item.cmd).width;
      const chipW = textW + 32;
      const chipH = 44;

      if (cx + chipW > x + cardW - 32) {
        cx = x + 32;
        cy += chipH + 14;
      }

      ctx.fillStyle = '#090b0e';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx, cy, chipW, chipH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#eef2f6';
      ctx.fillText(item.cmd, cx + 16, cy + 30);

      cx += chipW + 12;
    });
  });

  const link = document.createElement('a');
  link.download = 'linux-commands-4k-wallpaper.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('Exported 3840×2160 4K PNG!');
});

renderGrid();
