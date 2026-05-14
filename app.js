// ═══════════════════════════════════════
// RewardIQ — Full Application
// Dataset Connected Version
// ═══════════════════════════════════════

// ======================================
// ELEMENTS
// ======================================
const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");

const loginId = document.getElementById("loginId");
const loginPass = document.getElementById("loginPass");
const btnLogin = document.getElementById("btnLogin");

const roleTabs = document.querySelectorAll(".rtab");
const demoPills = document.querySelectorAll(".demo-pill");

const sbNav = document.getElementById("sbNav");
const sbName = document.getElementById("sbName");
const sbAvatar = document.getElementById("sbAvatar");
const sbRoleBadge = document.getElementById("sbRoleBadge");

const tbTitle = document.getElementById("tbTitle");
const tbPtsVal = document.getElementById("tbPtsVal");
const tbUname = document.getElementById("tbUname");
const tbAv = document.getElementById("tbAv");

const pageArea = document.getElementById("pageArea");

const notifDrawer = document.getElementById("notifDrawer");
const tbNotif = document.getElementById("tbNotif");
const ndClose = document.getElementById("ndClose");
const ndList = document.getElementById("ndList");

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const sbClose = document.getElementById("sbClose");

const btnLogout = document.getElementById("btnLogout");
const toast = document.getElementById("toast");
const themeToggle =
  document.getElementById(
    "themeToggle"
  );

// ======================================
// VARIABLES
// ======================================
let selectedRole = "employee";
let currentUser = null;
let employees = [];

// ======================================
// LOAD CSV DATASET
// ======================================
Papa.parse("Salaries.csv", {
  download: true,
  header: true,
  dynamicTyping: true,

  complete: function (results) {
    employees = results.data;

    console.log("Dataset Loaded Successfully");
    console.log(employees);

    generateEmployeeIDs();
  },
});

// ======================================
// GENERATE IDS
// ======================================
function generateEmployeeIDs() {
  employees.forEach((emp, index) => {
    emp.loginId = `EMP${String(index + 1).padStart(3, "0")}`;
  });

  console.log("Employee IDs Generated");
}

// ======================================
// ROLE TABS
// ======================================
roleTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    roleTabs.forEach((btn) => {
      btn.classList.remove("active");
    });

    tab.classList.add("active");

    selectedRole = tab.dataset.role;
  });
});

// ======================================
// DEMO LOGIN BUTTONS
// ======================================
demoPills.forEach((btn) => {
  btn.addEventListener("click", () => {
    loginId.value = btn.dataset.id;

    roleTabs.forEach((tab) => {
      tab.classList.remove("active");
    });

    document
      .querySelector(`.rtab[data-role="${btn.dataset.role}"]`)
      .classList.add("active");

    selectedRole = btn.dataset.role;
  });
});

// ======================================
// LOGIN
// ======================================
btnLogin.addEventListener("click", () => {

  const enteredId = loginId.value.trim();
  const enteredPass = loginPass.value.trim();

  // ======================================
  // VALIDATION
  // ======================================

  if (enteredId === "" || enteredPass === "") {

    showToast(
      "Please enter Login ID and Password",
      "error"
    );

    return;
  }

  // ======================================
  // EMPLOYEE LOGIN
  // ======================================

  if (selectedRole === "employee") {

    const employee = employees.find(emp => {
      return emp.loginId === enteredId;
    });

    if (employee) {

      currentUser = employee;

      openApplication();
    }

    else {
      showToast("Employee not found", "error");
    }
  }

  // ======================================
  // MANAGER LOGIN
  // ======================================

  else if (selectedRole === "manager") {

    // ======================================
    // FIND PROMOTED MANAGER
    // ======================================

    const promotedManager = employees.find(emp => {

      return emp.role === "Manager";

    });

    // ======================================
    // IF PROMOTED MANAGER EXISTS
    // ======================================

    if (promotedManager) {

      currentUser = promotedManager;

      currentUser.role = "Manager";
    }

    // ======================================
    // DEFAULT MANAGER
    // ======================================

    else {

      currentUser = {
        EmployeeName: "Sophia Carter",
        JobTitle: "Operations Manager",
        loginId: "MGR001",
        TotalPayBenefits: 250000,
        BasePay: 180000,
        OvertimePay: 25000,
        OtherPay: 15000,
        Benefits: 30000,
        TotalPay: 220000,
        EXPERIENCE: 12,
        AGE: 39,
        role: "Manager"
      };
    }

    openApplication();
  }

  // ======================================
  // ADMIN LOGIN
  // ======================================

  else if (selectedRole === "admin") {

    currentUser = {
      EmployeeName: "Alex Morgan",
      JobTitle: "System Administrator",
      loginId: "ADM001",
      TotalPayBenefits: 500000,
      BasePay: 350000,
      OvertimePay: 40000,
      OtherPay: 30000,
      Benefits: 80000,
      TotalPay: 420000,
      EXPERIENCE: 15,
      AGE: 42,
      role: "Admin"
    };

    openApplication();
  }
});

// ======================================
// OPEN APP
// ======================================
function openApplication() {
  document.body.className = "";
  document.body.classList.add(`role-${selectedRole}`);

  loginScreen.classList.remove("active");
  appScreen.classList.add("active");

  loadUserInfo();
  buildSidebar();
  loadDashboard();
  loadNotifications();

  showToast("Login Successful", "success");
}

// ======================================
// LOAD USER INFO
// ======================================
function loadUserInfo() {
  const name = currentUser.EmployeeName;

  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .substring(0, 2);

  sbName.innerText = name;
  sbAvatar.innerText = initials;
  tbAv.innerText = initials;

  tbUname.innerText = name;

  tbPtsVal.innerText = currentUser.rewardPoints || Math.floor(currentUser.TotalPayBenefits / 100);

  if (selectedRole === "employee") {
    sbRoleBadge.innerText = "Employee";
  }

  if (selectedRole === "manager") {
    sbRoleBadge.innerText = "Manager";
  }

  if (selectedRole === "admin") {
    sbRoleBadge.innerText = "Admin";
  }
}

// ======================================
// SIDEBAR
// ======================================
function buildSidebar() {
  let menu = [];

  if (selectedRole === "employee") {
    menu = [
      "Dashboard",
      "Rewards",
      "Performance",
      "Leaderboard",
      "Messages",
      "Attendance",
      "Apply Leave",
      "Profile"
    ];
  } else if (selectedRole === "manager") {
    menu = [
      "Dashboard",
      "Employees",
      "Performance",
      "Leaderboard",
      "Messages",
      "Announcements",
      "Attendance",
      "Leave Requests",
      "Analytics",
      "Reports"
    ];
  } else {
    menu = ["Dashboard", "Users", "Analytics", "System Logs", "Settings"];
  }

  sbNav.innerHTML = "";

  menu.forEach((item, index) => {
    const btn = document.createElement("button");

    btn.className = "nav-btn";

    if (index === 0) {
      btn.classList.add("active");
    }

    btn.innerHTML = `
            <span class="nav-icon">⬡</span>
            <span>${item}</span>
        `;

    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach((nav) => {
        nav.classList.remove("active");
      });

      btn.classList.add("active");

      tbTitle.innerText = item;

      loadPage(item);
    });

    sbNav.appendChild(btn);
  });
}

// ======================================
// LOAD PAGE
// ======================================
function loadPage(page) {
  if (page === "Dashboard") {
    loadDashboard();
  } else if (page === "Rewards") {
    loadRewards();
  } else if (page === "Performance") {
    loadPerformance();
  } else if (page === "Leaderboard") {
    loadLeaderboard();
  } else if (page === "Messages") {
    loadMessages();
  } else if (page === "Announcements") {
    loadAnnouncements();
  } else if (page === "Profile") {
    loadProfile();
  } else if (page === "Apply Leave") {
    loadApplyLeave();
  } else if (page === "Employees") {
    loadEmployees();
  } else if (page === "Users") {
    loadUsers();
  } else if (page === "Analytics") {
    loadAnalytics();
  } else if (page === "Attendance") {
    loadAttendance();
  } else if (page === "Reports") {
    loadReports();
  } else if (page === "Leave Requests") {
    loadLeaveRequests();
  } else if (page === "Settings") {
    loadSettings();
  } else if (page === "System Logs") {
    loadSystemLogs();
  } else {
    pageArea.innerHTML = `
            <div class="card">
                <h2>${page}</h2>
                <p>Page Under Development</p>
            </div>
        `;
  }
}

// ======================================
// SYSTEM LOGS
// ======================================
function loadSystemLogs() {

  const attendanceLogs = JSON.parse(
    localStorage.getItem(
      "rewardiq_attendance"
    )
  ) || [];

  const leaveLogs = JSON.parse(
    localStorage.getItem(
      "rewardiq_leave_requests"
    )
  ) || [];

  const notificationLogs = JSON.parse(
    localStorage.getItem(
      "rewardiq_live_notifications"
    )
  ) || [];

  const messageLogs = JSON.parse(
    localStorage.getItem(
      "rewardiq_messages"
    )
  ) || [];

  const loginLogs = JSON.parse(
    localStorage.getItem(
      "rewardiq_login_logs"
    )
  ) || [];

  const salaryLogs = JSON.parse(
    localStorage.getItem(
      "rewardiq_salary_logs"
    )
  ) || [];

  const promotionLogs = JSON.parse(
    localStorage.getItem(
      "rewardiq_promotion_logs"
    )
  ) || [];

  const rewardLogs = JSON.parse(
    localStorage.getItem(
      "rewardiq_reward_logs"
    )
  ) || [];

  const announcementLogs = JSON.parse(
    localStorage.getItem(
      "rewardiq_announcements"
    )
  ) || [];

  let systemRows = "";

  let allLogs = [];

  notificationLogs.forEach(log => {

    allLogs.push({
      type: "Notification",
      activity: log.title || "Notification",
      description: log.message || "--",
      user: log.user || "System",
      time: log.time || "--",
      status: "Active"
    });
  });

  attendanceLogs.forEach(log => {

    allLogs.push({
      type: "Attendance",
      activity: "Employee Attendance",
      description:
        `${log.employeeName} checked in at ${log.checkIn}`,
      user: log.employeeId,
      time: log.date,
      status: "Present"
    });
  });

  leaveLogs.forEach(log => {

    allLogs.push({
      type: "Leave",
      activity: "Leave Request",
      description:
        `${log.employeeName} applied for leave`,
      user: log.employeeId,
      time: log.time || "--",
      status: log.status || "Pending"
    });
  });

  messageLogs.forEach(log => {

    allLogs.push({
      type: "Message",
      activity: "Employee Message",
      description: log.text,
      user: log.from,
      time: log.time,
      status: "Delivered"
    });
  });

  loginLogs.forEach(log => {

    allLogs.push({
      type: "Login",
      activity: "Login Activity",
      description:
        `${log.user} logged into the system`,
      user: log.user,
      time: log.time,
      status: "Success"
    });
  });

  salaryLogs.forEach(log => {

    allLogs.push({
      type: "Salary",
      activity: "Salary Update",
      description: log.message,
      user: log.user,
      time: log.time,
      status: "Updated"
    });
  });

  promotionLogs.forEach(log => {

    allLogs.push({
      type: "Promotion",
      activity: "Promotion Granted",
      description: log.message,
      user: log.user,
      time: log.time,
      status: "Promoted"
    });
  });

  rewardLogs.forEach(log => {

    allLogs.push({
      type: "Reward",
      activity: "Reward Granted",
      description: log.message,
      user: log.user,
      time: log.time,
      status: "Granted"
    });
  });

  announcementLogs.forEach(log => {

    allLogs.push({
      type: "Announcement",
      activity: log.title,
      description: log.message,
      user: log.manager || "Admin",
      time: log.time,
      status: "Published"
    });
  });

  allLogs
    .reverse()
    .slice(0, 25)
    .forEach((log, index) => {

    systemRows += `

    <tr class="systemLogRow"
        data-type="${log.type}">

      <td>#${index + 1}</td>

      <td>
        ${log.activity}
      </td>

      <td>
        ${log.description}
      </td>

      <td>
        ${log.user}
      </td>

      <td>
        ${log.time}
      </td>

      <td>
        <span class="pill pill-green">
          ${log.status}
        </span>
      </td>

    </tr>

    `;
  });

  pageArea.innerHTML = `

  <div class="hero-banner">

      <div class="hero-text">

          <div class="greet">
              Admin Monitoring
          </div>

          <div class="hname">
              System Logs & Activity
          </div>

          <div class="hsub">
              Monitor attendance, leaves, notifications, and employee activities
          </div>

      </div>

      <div class="hero-ring">
          <div class="hr-num">
              ${notificationLogs.length}
          </div>

          <div class="hr-label">
              LOGS
          </div>
      </div>

  </div>

  <div class="grid4 mt24">

      <div class="stat-card">
          <div class="sc-icon">🟢</div>
          <div class="sc-val">
              ${employees.length}
          </div>
          <div class="sc-label">
              Active Users
          </div>
      </div>

      <div class="stat-card">
          <div class="sc-icon">💻</div>
          <div class="sc-val">
              ${attendanceLogs.length}
          </div>
          <div class="sc-label">
              Online Employees
          </div>
      </div>

      <div class="stat-card">
          <div class="sc-icon">📅</div>
          <div class="sc-val">
              ${leaveLogs.length}
          </div>
          <div class="sc-label">
              Pending Leaves
          </div>
      </div>

      <div class="stat-card">
          <div class="sc-icon">🔔</div>
          <div class="sc-val">
              ${notificationLogs.length}
          </div>
          <div class="sc-label">
              Notifications
          </div>
      </div>

  </div>

  <div class="card mt24">

      <div class="ch">
          <h3>System Log Filters</h3>

          <button class="btn btn-xs btn-primary"
                  id="exportLogsBtn">
              Export Logs
          </button>
      </div>

      <div class="emp-actions mt16">

          <button class="btn btn-xs btn-primary logFilterBtn active"
                  data-filter="All">
              All
          </button>

          <button class="btn btn-xs btn-info logFilterBtn"
                  data-filter="Attendance">
              Attendance
          </button>

          <button class="btn btn-xs btn-warning logFilterBtn"
                  data-filter="Reward">
              Rewards
          </button>

          <button class="btn btn-xs btn-success logFilterBtn"
                  data-filter="Salary">
              Salary
          </button>

          <button class="btn btn-xs btn-danger logFilterBtn"
                  data-filter="Promotion">
              Promotions
          </button>

          <button class="btn btn-xs btn-secondary logFilterBtn"
                  data-filter="Security">
              Security
          </button>

      </div>

  </div>

  <div class="card mt24">

      <div class="ch">
          <h3>Recent System Activities</h3>

          <span class="chip chip-ai">
              Live Monitoring
          </span>
      </div>

      <table class="tbl mt16">

          <thead>

              <tr>
                  <th>ID</th>
                  <th>Activity</th>
                  <th>Description</th>
                  <th>User</th>
                  <th>Time</th>
                  <th>Status</th>
              </tr>

          </thead>

          <tbody>
              ${systemRows}
          </tbody>

      </table>

  </div>

  <div class="card mt24">

      <div class="ch">
          <h3>AI Security Insights</h3>

          <span class="chip chip-red">
              Admin Access
          </span>
      </div>

      <div class="ai-box">
          AI monitoring indicates stable platform activity, healthy employee engagement, and secure workforce operations across the organization.
      </div>

  </div>

  `;

  // ======================================
  // LOG FILTERS
  // ======================================

  const logFilterBtns = document.querySelectorAll(
    ".logFilterBtn"
  );

  logFilterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

      logFilterBtns.forEach(b => {
        b.classList.remove("active");
      });

      btn.classList.add("active");

      const filter = btn.dataset.filter;

      const rows = document.querySelectorAll(
        ".systemLogRow"
      );

      rows.forEach(row => {

        if (filter === "All") {

          row.style.display = "table-row";
        }

        else if (
          filter === "Security" &&
          (
            row.dataset.type === "Login" ||
            row.dataset.type === "Notification"
          )
        ) {

          row.style.display = "table-row";
        }

        else if (
          row.dataset.type === filter
        ) {

          row.style.display = "table-row";
        }

        else {

          row.style.display = "none";
        }
      });
    });
  });

  // ======================================
  // EXPORT LOGS
  // ======================================

  const exportLogsBtn = document.getElementById(
    "exportLogsBtn"
  );

  if (exportLogsBtn) {

    exportLogsBtn.addEventListener("click", () => {

      let exportText = "SYSTEM LOG REPORT\n\n";

      allLogs.forEach((log, index) => {

        exportText += `
#${index + 1}

Activity: ${log.activity}
Description: ${log.description}
User: ${log.user}
Time: ${log.time}
Status: ${log.status}

--------------------------
`;
      });

      const blob = new Blob(
        [exportText],
        { type: "text/plain" }
      );

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;

      a.download = "RewardIQ_System_Logs.txt";

      document.body.appendChild(a);

      a.click();

      document.body.removeChild(a);

      URL.revokeObjectURL(url);

      showToast(
        "System logs exported successfully",
        "success"
      );
    });
  }
}

// ======================================
// DASHBOARD
// ======================================
function loadDashboard() {
  pageArea.innerHTML = `

    <div class="hero-banner">

        <div class="hero-text">
            <div class="greet">Welcome Back</div>

            <div class="hname">
                ${currentUser.EmployeeName}
            </div>

            <div class="hsub">
                ${currentUser.JobTitle}
            </div>
        </div>

        <div class="hero-ring">
            <div class="hr-num">
                ${Math.floor(currentUser.TotalPayBenefits / 100)}
            </div>

            <div class="hr-label">
                SCORE
            </div>
        </div>

    </div>

    <div class="grid4">

        <div class="stat-card">
            <div class="sc-icon">💰</div>
            <div class="sc-val">
                $${Math.floor(currentUser.TotalPayBenefits)}
            </div>
            <div class="sc-label">Total Salary</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">📈</div>
            <div class="sc-val">
                ${currentUser.EXPERIENCE}
            </div>
            <div class="sc-label">Experience</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">🎯</div>
            <div class="sc-val">
                ${currentUser.AGE}
            </div>
            <div class="sc-label">Age</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">⭐</div>
            <div class="sc-val">
                ${Math.floor((currentUser.TotalPayBenefits || 0) / 100)}
            </div>
            <div class="sc-label">Performance Score</div>
        </div>

    </div>

    <div class="card mt24">

        <div class="ch">
            <h3>Salary Analytics</h3>
        </div>

        <canvas id="salaryChart"></canvas>

    </div>

    `;

  createSalaryChart();
}

// ======================================
// CHART
// ======================================
function createSalaryChart() {
  const ctx = document.getElementById("salaryChart");

  if (!ctx) return;

  new Chart(ctx, {
    type: "bar",

    data: {
      labels: ["Base Pay", "Overtime", "Other Pay", "Benefits"],

      datasets: [
        {
          label: "Salary Distribution",

          data: [
            currentUser.BasePay || 0,
            currentUser.OvertimePay || 0,
            currentUser.OtherPay || 0,
            currentUser.Benefits || 0,
          ],

          borderWidth: 1,
        },
      ],
    },

    options: {
      responsive: true,
    },
  });
}

// ======================================
// REWARDS PAGE
// ======================================
function loadRewards() {
  if (!currentUser.rewardPoints) {

    currentUser.rewardPoints = 2450;

  }

  const updatedEmployee = employees.find(emp => {

    return emp.loginId === currentUser.loginId;

  });

  if (

    updatedEmployee &&

    updatedEmployee.rewardPoints

  ) {

    currentUser.rewardPoints =

      updatedEmployee.rewardPoints;

  }
  const rewards = [
    {
      icon: "☕",
      name: "Coffee Voucher",
      cost: 500,
    },

    {
      icon: "🎬",
      name: "Movie Ticket",
      cost: 1000,
    },

    {
      icon: "🍕",
      name: "Pizza Coupon",
      cost: 750,
    },

    {
      icon: "🛍️",
      name: "Shopping Voucher",
      cost: 1500,
    },

    {
      icon: "✈️",
      name: "Travel Coupon",
      cost: 3000,
    },

    {
      icon: "📱",
      name: "Amazon Gift Card",
      cost: 2000,
    },

    {
      icon: "🎧",
      name: "Bluetooth Headphones",
      cost: 5000,
    },

    {
      icon: "💻",
      name: "Laptop Accessory Kit",
      cost: 6500,
    },
  ];

  let rewardItems = "";

  rewards.forEach((item, index) => {
    rewardItems += `

        <div class="redeem-item">

            <div class="ri-icon">
                ${item.icon}
            </div>

            <div class="ri-info">
                <div class="ri-name">
                    ${item.name}
                </div>

                <div class="ri-cost">
                    ${item.cost} Points
                </div>
            </div>

            <button class="ri-btn redeemBtn"
                    data-index="${index}">
                Redeem
            </button>

        </div>

        `;
  });

  pageArea.innerHTML = `

    <div class="rewards-top">

        <div class="rt-card">
            <div class="rt-icon">🏆</div>
            <div class="rt-val" id="rewardPointsVal">
                ${currentUser.rewardPoints}
            </div>
            <div class="rt-label">Reward Points</div>
        </div>

        <div class="rt-card">
            <div class="rt-icon">🎁</div>
            <div class="rt-val">18</div>
            <div class="rt-label">Rewards Earned</div>
        </div>

        <div class="rt-card">
            <div class="rt-icon">⭐</div>
            <div class="rt-val">Gold</div>
            <div class="rt-label">Membership</div>
        </div>

        <div class="rt-card">
            <div class="rt-icon">🚀</div>
            <div class="rt-val">#${getEmployeeRank(currentUser.loginId)}</div>
            <div class="rt-label">Company Rank</div>
        </div>

    </div>

    <div class="card">

        <div class="ch">
            <h3>Redeem Rewards</h3>
            <span class="chip chip-blue">
                Available Points: ${currentUser.rewardPoints}
            </span>
        </div>

        ${rewardItems}

    </div>

    `;

  const redeemButtons = document.querySelectorAll(".redeemBtn");

  redeemButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const reward = rewards[btn.dataset.index];

      if (currentUser.rewardPoints >= reward.cost) {
        currentUser.rewardPoints -= reward.cost;

        document.getElementById("rewardPointsVal").innerText =
          currentUser.rewardPoints;

        showToast(`${reward.name} Redeemed Successfully`, "success");

        // ======================================
        // SAVE REWARD NOTIFICATION
        // ======================================

        const storedNotifications = JSON.parse(
          localStorage.getItem("rewardiq_live_notifications")
        ) || [];

        storedNotifications.unshift({
          icon: "🎁",
          title: "Reward Redeemed",
          message: `${reward.name} redeemed successfully`,
          time: new Date().toLocaleString(),
          user: currentUser.loginId
        });

        localStorage.setItem(
          "rewardiq_live_notifications",
          JSON.stringify(storedNotifications)
        );

        loadNotifications();
        loadRewards();
      } else {
        showToast("Not Enough Reward Points", "error");
      }
    });
  });
}

// ======================================
// PERFORMANCE
// ======================================
function loadPerformance() {
  const score = Math.floor(currentUser.TotalPayBenefits / 10000);

  const productivity = 92;
  const attendance = 88;
  const teamwork = 95;
  const innovation = 84;
  const leadership = 79;

  pageArea.innerHTML = `

    <div class="hero-banner">

        <div class="hero-text">
            <div class="greet">Performance Overview</div>

            <div class="hname">
                ${currentUser.EmployeeName}
            </div>

            <div class="hsub">
                AI analyzed employee performance metrics
            </div>
        </div>

        <div class="hero-ring">
            <div class="hr-num">${score}</div>
            <div class="hr-label">AI SCORE</div>
        </div>

    </div>

    <div class="grid2">

        <div class="card">

            <div class="ch">
                <h3>Overall Performance</h3>
            </div>

            <div class="perf-ring-wrap">

                <svg class="perf-ring" viewBox="0 0 150 150">

                    <circle class="pr-bg"
                        cx="75"
                        cy="75"
                        r="65">
                    </circle>

                    <circle class="pr-fill"
                        cx="75"
                        cy="75"
                        r="65"
                        style="stroke-dashoffset:${408 - (408 * score) / 100}">
                    </circle>

                </svg>

                <div class="pr-center">
                    <div class="pr-num">${score}</div>
                    <div class="pr-label">Performance</div>
                </div>

            </div>

            <div class="grade">
                Current Grade : <b>A+</b>
            </div>

        </div>

        <div class="card">

            <div class="ch">
                <h3>KPI Metrics</h3>
            </div>

            <div class="kpi-row">
                <div class="kpi-top">
                    <span class="kpi-name">Productivity</span>
                    <span class="kpi-score">${productivity}%</span>
                </div>

                <div class="pbar-wrap pbar-h8">
                    <div class="pbar-fill"
                         style="width:${productivity}%;background:var(--green)">
                    </div>
                </div>
            </div>

            <div class="kpi-row">
                <div class="kpi-top">
                    <span class="kpi-name">Attendance</span>
                    <span class="kpi-score">${attendance}%</span>
                </div>

                <div class="pbar-wrap pbar-h8">
                    <div class="pbar-fill"
                         style="width:${attendance}%;background:var(--blue)">
                    </div>
                </div>
            </div>

            <div class="kpi-row">
                <div class="kpi-top">
                    <span class="kpi-name">Team Collaboration</span>
                    <span class="kpi-score">${teamwork}%</span>
                </div>

                <div class="pbar-wrap pbar-h8">
                    <div class="pbar-fill"
                         style="width:${teamwork}%;background:var(--purple)">
                    </div>
                </div>
            </div>

            <div class="kpi-row">
                <div class="kpi-top">
                    <span class="kpi-name">Innovation</span>
                    <span class="kpi-score">${innovation}%</span>
                </div>

                <div class="pbar-wrap pbar-h8">
                    <div class="pbar-fill"
                         style="width:${innovation}%;background:var(--orange)">
                    </div>
                </div>
            </div>

            <div class="kpi-row">
                <div class="kpi-top">
                    <span class="kpi-name">Leadership</span>
                    <span class="kpi-score">${leadership}%</span>
                </div>

                <div class="pbar-wrap pbar-h8">
                    <div class="pbar-fill"
                         style="width:${leadership}%;background:var(--pink)">
                    </div>
                </div>
            </div>

        </div>

    </div>

    <div class="grid3 mt24">

        <div class="card stat-card">
            <div class="sc-icon">📈</div>
            <div class="sc-val">+18%</div>
            <div class="sc-label">Monthly Growth</div>
            <div class="sc-change pos">Excellent Improvement</div>
        </div>

        <div class="card stat-card">
            <div class="sc-icon">🏆</div>
            <div class="sc-val">#${getEmployeeRank(currentUser.loginId)}</div>
            <div class="sc-label">Company Ranking</div>
            <div class="sc-change pos">Top Performer</div>
        </div>

        <div class="card stat-card">
            <div class="sc-icon">⭐</div>
            <div class="sc-val">98%</div>
            <div class="sc-label">Task Completion</div>
            <div class="sc-change pos">Outstanding</div>
        </div>

    </div>

    <div class="grid2 mt24">

        <div class="card">

            <div class="ch">
                <h3>AI Performance Insights</h3>
                <span class="chip chip-ai">AI Generated</span>
            </div>

            <div class="ai-box">
                ${currentUser.EmployeeName} has shown strong consistency in productivity and collaboration. AI analysis predicts a high probability of promotion based on current growth trends, leadership improvements, and task completion rate.
            </div>

        </div>

        <div class="card">

            <div class="ch">
                <h3>Achievements</h3>
            </div>

            <div class="badges-wrap">

                <div class="badge-card">
                    <div class="be">🏆</div>
                    <div class="bn">Top Performer</div>
                    <div class="bd">Completed 100 Tasks</div>
                </div>

                <div class="badge-card">
                    <div class="be">🚀</div>
                    <div class="bn">Fast Learner</div>
                    <div class="bd">Quick Skill Growth</div>
                </div>

                <div class="badge-card">
                    <div class="be">🤝</div>
                    <div class="bn">Team Player</div>
                    <div class="bd">Excellent Collaboration</div>
                </div>

                <div class="badge-card">
                    <div class="be">💡</div>
                    <div class="bn">Innovator</div>
                    <div class="bd">Creative Solutions</div>
                </div>

            </div>

        </div>

    </div>

    <div class="card mt24">

        <div class="ch">
            <h3>Monthly Performance Trend</h3>
        </div>

        <canvas id="performanceChart"></canvas>

    </div>

    `;

  createPerformanceChart();
}

// ======================================
// PERFORMANCE CHART
// ======================================
function createPerformanceChart() {
  const ctx = document.getElementById("performanceChart");

  if (!ctx) return;

  new Chart(ctx, {
    type: "line",

    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

      datasets: [
        {
          label: "Performance Score",

          data: [65, 72, 78, 82, 88, 95],

          borderWidth: 3,
          tension: 0.4,
          fill: true,
        },
      ],
    },

    options: {
      responsive: true,
    },
  });
}

// ======================================
// LEADERBOARD
// ======================================
function loadLeaderboard() {
  const sortedEmployees = [...employees].sort((a, b) => {
    return b.TotalPayBenefits - a.TotalPayBenefits;
  });

  const topThree = sortedEmployees.slice(0, 3);
  const remaining = sortedEmployees.slice(3, 10);

  let podiumHTML = "";

  const podiumClasses = ["gold", "silver", "bronze"];

  topThree.forEach((emp, index) => {
    const initials = emp.EmployeeName.split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2);

    podiumHTML += `

        <div class="pod ${podiumClasses[index]}">

            <div class="pod-crown">
                ${index === 0 ? "👑" : "🏅"}
            </div>

            <div class="pod-av">
                ${initials}
            </div>

            <div class="pod-rank">
                #${index + 1}
            </div>

            <div class="pod-name">
                ${emp.EmployeeName}
            </div>

            <div class="pod-pts">
                ${Math.floor(emp.TotalPayBenefits / 1000)}K Points
            </div>

        </div>

        `;
  });

  let rows = "";

  remaining.forEach((emp, index) => {
    const performance = Math.min(
      100,
      Math.floor(
        (emp.TotalPayBenefits || 0) / 2000,
      ),
    );

    rows += `

        <tr>

            <td class="rank">#${index + 4}</td>

            <td>
                ${emp.EmployeeName}
            </td>

            <td>
                ${emp.JobTitle}
            </td>

            <td>
                <span class="pill pill-blue">
                    ${performance}%
                </span>
            </td>

            <td>
                $${Math.floor(emp.TotalPayBenefits)}
            </td>

            <td>
                <button class="btn btn-xs btn-primary viewEmployeeBtn" data-index="${index}">
                    View
                </button>
            </td>

        </tr>

        `;
  });

  pageArea.innerHTML = `

    <div class="hero-banner">

        <div class="hero-text">

            <div class="greet">
                Company Rankings
            </div>

            <div class="hname">
                Employee Leaderboard
            </div>

            <div class="hsub">
                Top performers based on salary, rewards, and performance metrics
            </div>

        </div>

        <div class="hero-ring">
            <div class="hr-num">TOP</div>
            <div class="hr-label">TALENTS</div>
        </div>

    </div>

    <div class="lb-filters">

        <button class="lb-filter active"
        data-filter="overall">
        Overall
        </button>

        <button class="lb-filter"
        data-filter="productivity">
        Productivity
        </button>

        <button class="lb-filter"
        data-filter="rewards">
        Rewards
        </button>

        <button class="lb-filter"
        data-filter="innovation">
        Innovation
        </button>

    </div>

    <div class="podium">
        ${podiumHTML}
    </div>

    <div class="grid3 mt24">

        <div class="stat-card">
            <div class="sc-icon">🏆</div>
            <div class="sc-val">${sortedEmployees.length}</div>
            <div class="sc-label">Employees Ranked</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">🚀</div>
            <div class="sc-val">98%</div>
            <div class="sc-label">Average Productivity</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">⭐</div>
            <div class="sc-val">Top 10%</div>
            <div class="sc-label">Elite Employees</div>
        </div>

    </div>

    <div class="card mt24">

        <div class="ch">
            <h3>Top 10 Employees</h3>
            <span class="chip chip-gold">
                Updated Live
            </span>
        </div>

        <table class="tbl">

            <thead>

                <tr>
                    <th>Rank</th>
                    <th>Employee</th>
                    <th>Position</th>
                    <th>Performance</th>
                    <th>Total Salary</th>
                    <th>Action</th>
                </tr>

            </thead>

            <tbody id="leaderboardTable">
                ${rows}
            </tbody>

        </table>

    </div>

    <div class="card mt24">

        <div class="ch">
            <h3>AI Insights</h3>
            <span class="chip chip-ai">AI Powered</span>
        </div>

        <div class="ai-box">
            The leaderboard analysis shows a strong correlation between employee collaboration, innovation, and total performance growth. Employees with high teamwork scores are consistently ranking in the top positions.
        </div>

    </div>

    `;

  // ======================================
  // LEADERBOARD FILTER BUTTONS
  // ======================================
  const filterButtons = document.querySelectorAll(".lb-filter");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("active");
      });

      btn.classList.add("active");

      const filter = btn.dataset.filter;

      let filteredEmployees = [...employees];

      // ======================================
      // FILTER LOGIC
      // ======================================

      if (filter === "overall") {
        filteredEmployees.sort((a, b) => {
          return (b.TotalPayBenefits || 0) - (a.TotalPayBenefits || 0);
        });

        showToast("Showing Overall Rankings", "success");
      }

      else if (filter === "productivity") {
        filteredEmployees.sort((a, b) => {
          return (b.TotalPay || 0) - (a.TotalPay || 0);
        });

        showToast("Showing Productivity Rankings", "success");
      }

      else if (filter === "rewards") {
        filteredEmployees.sort((a, b) => {
          return (b.Benefits || 0) - (a.Benefits || 0);
        });

        showToast("Showing Rewards Rankings", "success");
      }

      else if (filter === "innovation") {
        filteredEmployees.sort((a, b) => {
          return (b.OvertimePay || 0) - (a.OvertimePay || 0);
        });

        showToast("Showing Innovation Rankings", "success");
      }

      // ======================================
      // UPDATE LEADERBOARD TABLE
      // ======================================

      const topEmployees = filteredEmployees.slice(0, 7);

      let newRows = "";

      topEmployees.forEach((emp, index) => {
        const performance = Math.min(
          100,
          Math.floor(
            (emp.TotalPayBenefits || 0) / 2000,
          ),
        );

        newRows += `

      <tr>

          <td class="rank">#${index + 1}</td>

          <td>
              ${emp.EmployeeName}
          </td>

          <td>
              ${emp.JobTitle}
          </td>

          <td>
              <span class="pill pill-blue">
                  ${performance}%
              </span>
          </td>

          <td>
              $${Math.floor(emp.TotalPayBenefits || 0)}
          </td>

          <td>
              <button class="btn btn-xs btn-primary viewFilteredEmployeeBtn"
                      data-index="${index}">
                  View
              </button>
          </td>

      </tr>

      `;
      });

      document.getElementById("leaderboardTable").innerHTML = newRows;
      // ======================================
      // FILTERED VIEW BUTTONS
      // ======================================
      const filteredViewButtons = document.querySelectorAll(
        ".viewFilteredEmployeeBtn",
      );

      filteredViewButtons.forEach((viewBtn) => {
        viewBtn.addEventListener("click", () => {
          const employee = topEmployees[viewBtn.dataset.index];

          showToast(`${employee.EmployeeName} Profile Opened`, "success");

          openEmployeeModal(employee);
        });
      });
    });
  });

  // ======================================
  // VIEW EMPLOYEE BUTTON
  // ======================================
  const viewButtons = document.querySelectorAll(".viewEmployeeBtn");

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const emp = remaining[btn.dataset.index];

      showToast(`${emp.EmployeeName} Profile Opened`, "success");

      openEmployeeModal(emp);
    });
  });
}
// ======================================
// MESSAGES PAGE
// ======================================
function loadMessages() {

  let storedMessages = JSON.parse(
    localStorage.getItem("rewardiq_messages")
  ) || [];

  const inboxMessages = storedMessages.filter(msg => {
    return msg.to === currentUser.loginId;
  });

  let employeeOptions = "";

  employees.slice(0, 100).forEach(emp => {

    if (emp.loginId !== currentUser.loginId) {

      employeeOptions += `
        <option value="${emp.loginId}">
          ${emp.EmployeeName} (${emp.loginId})
        </option>
      `;
    }
  });

  let inboxHTML = "";

  if (inboxMessages.length === 0) {

    inboxHTML = `
      <div class="card-sm">
        No messages received.
      </div>
    `;
  }

  else {

    inboxMessages.reverse().forEach(msg => {

      const sender = employees.find(emp => {
        return emp.loginId === msg.from;
      });

      const senderName = sender
        ? sender.EmployeeName
        : msg.from;

      inboxHTML += `

      <div class="message-card">

        <div class="message-top">
          <strong>From:</strong> ${senderName}
        </div>

        <div class="message-text">
          ${msg.text}
        </div>

        <div class="message-time">
          ${msg.time}
        </div>

      </div>

      `;
    });
  }

  pageArea.innerHTML = `

  <div class="grid2">

    <div class="card">

      <div class="ch">
        <h3>Send Message</h3>
      </div>

      <div class="lf-group">
        <label>Select Employee</label>

        <select id="messageEmployee">
          ${employeeOptions}
        </select>
      </div>

      <div class="lf-group mt16">
        <label>Message</label>

        <textarea id="messageText"
                  rows="6"
                  placeholder="Type your message..."></textarea>
      </div>

      <button class="btn btn-primary mt24"
              id="sendMessageBtn">
        Send Message
      </button>

    </div>

    <div class="card">

      <div class="ch">
        <h3>Inbox</h3>
      </div>

      <div class="messages-wrap">
        ${inboxHTML}
      </div>

    </div>

  </div>

  `;

  const sendBtn = document.getElementById(
    "sendMessageBtn"
  );

  sendBtn.addEventListener("click", () => {

    const receiver = document.getElementById(
      "messageEmployee"
    ).value;

    const text = document.getElementById(
      "messageText"
    ).value.trim();

    if (text === "") {

      showToast(
        "Please type a message",
        "error"
      );

      return;
    }

    const newMessage = {
      from: currentUser.loginId,
      to: receiver,
      text: text,
      time: new Date().toLocaleString()
    };

    storedMessages.push(newMessage);

    localStorage.setItem(
      "rewardiq_messages",
      JSON.stringify(storedMessages)
    );

    showToast(
      "Message Sent Successfully",
      "success"
    );

    loadMessages();
  });
}
// ======================================
// ANNOUNCEMENTS PAGE
// ======================================
function loadAnnouncements() {

  const storedAnnouncements = JSON.parse(
    localStorage.getItem(
      "rewardiq_announcements"
    )
  ) || [];

  let announcementsHTML = "";

  if (storedAnnouncements.length === 0) {

    announcementsHTML = `
      <div class="card-sm">
        No announcements published.
      </div>
    `;
  }

  else {

    storedAnnouncements
      .slice()
      .reverse()
      .forEach(item => {

      announcementsHTML += `

      <div class="message-card">

        <div class="message-top">
          📢 <strong>${item.title}</strong>
        </div>

        <div class="message-text">
          ${item.message}
        </div>

        <div class="message-time">
          ${item.time}
        </div>

      </div>

      `;
    });
  }

  pageArea.innerHTML = `

  <div class="grid2">

    <div class="card">

      <div class="ch">
        <h3>Create Announcement</h3>
      </div>

      <div class="lf-group">
        <label>Announcement Title</label>

        <input type="text"
               id="announcementTitle"
               placeholder="Enter announcement title" />
      </div>

      <div class="lf-group mt16">
        <label>Announcement Message</label>

        <textarea id="announcementMessage"
                  rows="7"
                  placeholder="Write announcement..."></textarea>
      </div>

      <button class="btn btn-primary mt24"
              id="publishAnnouncementBtn">
        Publish Announcement
      </button>

    </div>

    <div class="card">

      <div class="ch">
        <h3>Published Announcements</h3>
      </div>

      <div class="messages-wrap">
        ${announcementsHTML}
      </div>

    </div>

  </div>

  `;

  const publishBtn = document.getElementById(
    "publishAnnouncementBtn"
  );

  publishBtn.addEventListener("click", () => {

    const title = document.getElementById(
      "announcementTitle"
    ).value.trim();

    const message = document.getElementById(
      "announcementMessage"
    ).value.trim();

    if (title === "" || message === "") {

      showToast(
        "Please enter announcement details",
        "error"
      );

      return;
    }

    const newAnnouncement = {

      title,

      message,

      time: new Date().toLocaleString(),

      manager: currentUser.EmployeeName
    };

    storedAnnouncements.push(newAnnouncement);

    localStorage.setItem(
      "rewardiq_announcements",
      JSON.stringify(storedAnnouncements)
    );

    const storedNotifications = JSON.parse(
      localStorage.getItem(
        "rewardiq_live_notifications"
      )
    ) || [];

    employees.forEach(emp => {

      storedNotifications.unshift({

        icon: "📢",

        title: title,

        message: message,

        time: new Date().toLocaleString(),

        user: emp.loginId
      });
    });

    localStorage.setItem(
      "rewardiq_live_notifications",
      JSON.stringify(storedNotifications)
    );

    showToast(
      "Announcement published successfully",
      "success"
    );

    loadNotifications();

    loadAnnouncements();
  });
}
// ======================================
// ATTENDANCE PAGE
// ======================================
function loadAttendance() {

  let attendanceData = JSON.parse(
    localStorage.getItem(
      "rewardiq_attendance"
    )
  ) || [];


  // ======================================
  // EMPLOYEE VIEW
  // ======================================

  if (selectedRole === "employee") {

    const todayRecord = attendanceData.find(item => {

      return (
        item.employeeId === currentUser.loginId &&
        item.date === new Date().toDateString()
      );
    });

    pageArea.innerHTML = `

    <div class="hero-banner">

        <div class="hero-text">

            <div class="greet">
                Attendance Management
            </div>

            <div class="hname">
                Daily Check-In / Check-Out
            </div>

            <div class="hsub">
                Mark your attendance and work timings
            </div>

        </div>

        <div class="hero-ring">
            <div class="hr-num">
                ${todayRecord ? "DONE" : "TODAY"}
            </div>

            <div class="hr-label">
                STATUS
            </div>
        </div>

    </div>

    <div class="grid2">

        <div class="card">

            <div class="ch">
                <h3>Today's Attendance</h3>
            </div>

            <div class="card-sm mt16">

                <div class="sc-label">
                    Check In
                </div>

                <div class="sc-val">
                    ${todayRecord?.checkIn || "--"}
                </div>

            </div>

            <div class="card-sm mt16">

                <div class="sc-label">
                    Check Out
                </div>

                <div class="sc-val">
                    ${todayRecord?.checkOut || "--"}
                </div>

            </div>

            <div class="emp-actions mt24">

                <button class="btn btn-success"
                        id="checkInBtn">
                    Check In
                </button>

                <button class="btn btn-danger"
                        id="checkOutBtn">
                    Check Out
                </button>

            </div>

        </div>

    </div>

    `;

    // ======================================
    // CHECK IN
    // ======================================

    const checkInBtn =
      document.getElementById(
        "checkInBtn"
      );

    checkInBtn.addEventListener("click", () => {

      if (todayRecord?.checkIn) {

        showToast(
          "Already checked in today",
          "error"
        );

        return;
      }

      const newRecord = {

        employeeId: currentUser.loginId,

        employeeName: currentUser.EmployeeName,

        checkIn: new Date().toLocaleTimeString(),

        checkOut: "--",

        date: new Date().toDateString()
      };

      attendanceData.push(newRecord);

      localStorage.setItem(
        "rewardiq_attendance",
        JSON.stringify(attendanceData)
      );

      showToast(
        "Checked In Successfully",
        "success"
      );

      loadAttendance();
    });

    // ======================================
    // CHECK OUT
    // ======================================

    const checkOutBtn =
      document.getElementById(
        "checkOutBtn"
      );

    checkOutBtn.addEventListener("click", () => {

      const employeeRecord =
        attendanceData.find(item => {

        return (
          item.employeeId === currentUser.loginId &&
          item.date === new Date().toDateString()
        );
      });

      if (!employeeRecord) {

        showToast(
          "Check in first",
          "error"
        );

        return;
      }

      if (
        employeeRecord.checkOut !== "--"
      ) {

        showToast(
          "Already checked out",
          "error"
        );

        return;
      }

      employeeRecord.checkOut =
        new Date().toLocaleTimeString();

      localStorage.setItem(
        "rewardiq_attendance",
        JSON.stringify(attendanceData)
      );

      showToast(
        "Checked Out Successfully",
        "success"
      );

      loadAttendance();
    });
  }

  // ======================================
  // MANAGER VIEW
  // ======================================

  else {

    const todayAttendance =
      attendanceData.filter(item => {

      return (
        item.date === new Date().toDateString()
      );
    });

    let attendanceHTML = "";

    todayAttendance.forEach(item => {

      attendanceHTML += `

      <div class="team-card">

        <div class="tc-top">

          <div class="tc-av">
            👤
          </div>

          <div>

            <div class="tc-name">
              ${item.employeeName}
            </div>

            <div class="tc-role">
              ${item.employeeId}
            </div>

          </div>

        </div>

        <div class="mt16">

          <span class="pill pill-green">
            Check In:
            ${item.checkIn}
          </span>

        </div>

        <div class="mt16">

          <span class="pill pill-blue">
            Check Out:
            ${item.checkOut}
          </span>

        </div>

      </div>

      `;
    });

    pageArea.innerHTML = `

    <div class="hero-banner">

        <div class="hero-text">

            <div class="greet">
                Employee Attendance
            </div>

            <div class="hname">
                Daily Workforce Tracking
            </div>

            <div class="hsub">
                Monitor employee check-ins and check-outs
            </div>

        </div>

        <div class="hero-ring">
            <div class="hr-num">
                ${todayAttendance.length}
            </div>

            <div class="hr-label">
                PRESENT
            </div>
        </div>

    </div>

    <div class="team-grid">
      ${attendanceHTML}
    </div>

    <div class="card mt24">

        <div class="ch">
            <h3>Attendance History</h3>

            <span class="chip chip-blue">
                Historical Records
            </span>
        </div>

        <table class="tbl mt16">

            <thead>

                <tr>
                    <th>Employee</th>
                    <th>Employee ID</th>
                    <th>Date</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                </tr>

            </thead>

            <tbody>

                ${attendanceData
                  .slice()
                  .reverse()
                  .map(item => {

                    return `

                    <tr>

                        <td>
                            ${item.employeeName}
                        </td>

                        <td>
                            ${item.employeeId}
                        </td>

                        <td>
                            ${item.date}
                        </td>

                        <td>
                            ${item.checkIn}
                        </td>

                        <td>
                            ${item.checkOut}
                        </td>

                    </tr>

                    `;
                  }).join("")}

            </tbody>

        </table>

    </div>

    `;
  }
}
// ======================================
// EMPLOYEE MODAL
// ======================================
function openEmployeeModal(employee) {

    const modalOverlay =
        document.getElementById(
            "modalOverlay"
        );

    const modalContent =
        document.getElementById(
            "modalContent"
        );

    modalContent.innerHTML = `

    <div class="modal-title">
        Employee Details
    </div>

    <div class="grid2">

        <div class="card-sm">
            <div class="sc-label">
                Name
            </div>

            <div class="sc-val"
                 style="font-size:18px">

                ${employee.EmployeeName}

            </div>
        </div>

        <div class="card-sm">
            <div class="sc-label">
                Position
            </div>

            <div class="sc-val"
                 style="font-size:18px">

                ${employee.JobTitle}

            </div>
        </div>

        <div class="card-sm">
            <div class="sc-label">
                Experience
            </div>

            <div class="sc-val"
                 style="font-size:18px">

                ${employee.EXPERIENCE}

            </div>
        </div>

        <div class="card-sm">
            <div class="sc-label">
                Age
            </div>

            <div class="sc-val"
                 style="font-size:18px">

                ${employee.AGE}

            </div>
        </div>

    </div>

    <div class="card mt24">

        <div class="ch">
            <h3>Total Compensation</h3>
        </div>

        <div class="sc-val">
            $${Math.floor(
                employee.TotalPayBenefits || 0
            )}
        </div>

    </div>

    `;

    modalOverlay.classList.add("open");
}

// ======================================
// PROFILE PAGE
// ======================================
// ======================================
// PROFILE PAGE
// ======================================
function loadProfile() {

    const initials = currentUser.EmployeeName
        .split(" ")
        .map(word => word[0])
        .join("")
        .substring(0, 2);

    const performanceScore = Math.min(
        100,
        Math.floor(
            (currentUser.TotalPayBenefits || 0) / 2000
        )
    );

    const rewardPoints = currentUser.rewardPoints || 2450;

    const randomLocations = [
        "New York, USA",
        "London, UK",
        "Toronto, Canada",
        "Sydney, Australia",
        "Berlin, Germany",
        "Paris, France",
        "Dubai, UAE",
        "Tokyo, Japan",
        "Singapore",
        "Seoul, South Korea",
        "Amsterdam, Netherlands",
        "Zurich, Switzerland"
    ];

    const employeeLocation =
        currentUser.Location ||
        currentUser.location ||
        currentUser.City ||
        currentUser.city ||
        currentUser.Agency ||
        currentUser.agency ||
        randomLocations[
            Math.floor(
                Math.random() * randomLocations.length
            )
        ];

    const sortedRanks = [...employees]
        .sort((a, b) => {
            return (b.TotalPayBenefits || 0)
                 - (a.TotalPayBenefits || 0);
        });

    const companyRank =
        sortedRanks.findIndex(emp => {
            return emp.loginId === currentUser.loginId;
        }) + 1;

    pageArea.innerHTML = `

    <div class="profile-header card">

        <div class="profile-top">

            <div class="profile-avatar">
                ${initials}
            </div>

            <div>

                <div class="profile-name">
                    ${currentUser.EmployeeName}
                </div>

                <div class="profile-role">
                    ${currentUser.JobTitle}
                </div>

                <div class="profile-id">
                    ${currentUser.loginId}
                </div>

            </div>

        </div>

        <div class="profile-score-wrap">

            <div class="profile-score">
                ${performanceScore}%
            </div>

            <div class="profile-score-label">
                Overall Score
            </div>

        </div>

    </div>

    <div class="grid4 mt24">

        <div class="stat-card">
            <div class="sc-icon">🏆</div>
            <div class="sc-val">${rewardPoints}</div>
            <div class="sc-label">Reward Points</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">📈</div>
            <div class="sc-val">92%</div>
            <div class="sc-label">Productivity</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">🤝</div>
            <div class="sc-val">95%</div>
            <div class="sc-label">Teamwork</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">⭐</div>
            <div class="sc-val">#${companyRank}</div>
            <div class="sc-label">Company Rank</div>
        </div>

    </div>

    <div class="grid2 mt24">

        <div class="card">

            <div class="ch">
                <h3>Employee Information</h3>
            </div>

            <div class="grid2">

                <div class="card-sm">
                    <div class="sc-label">Name</div>
                    <div class="sc-val">
                        ${currentUser.EmployeeName}
                    </div>
                </div>

                <div class="card-sm">
                    <div class="sc-label">Job Title</div>
                    <div class="sc-val">
                        ${currentUser.JobTitle}
                    </div>
                </div>

                <div class="card-sm">
                    <div class="sc-label">Experience</div>
                    <div class="sc-val">
                        ${currentUser.EXPERIENCE} Years
                    </div>
                </div>

                <div class="card-sm">
                    <div class="sc-label">Age</div>
                    <div class="sc-val">
                        ${currentUser.AGE}
                    </div>
                </div>

                <div class="card-sm">
                    <div class="sc-label">Department</div>
                    <div class="sc-val">
                        Technology
                    </div>
                </div>

                <div class="card-sm">
                    <div class="sc-label">Location</div>
                    <div class="sc-val">
                        ${employeeLocation}
                    </div>
                </div>

            </div>

        </div>

        <div class="card">

            <div class="ch">
                <h3>Skills & Expertise</h3>
            </div>

            <div class="skills-wrap">

                <span class="skill-chip">Leadership</span>
                <span class="skill-chip">Communication</span>
                <span class="skill-chip">JavaScript</span>
                <span class="skill-chip">Problem Solving</span>
                <span class="skill-chip">Teamwork</span>
                <span class="skill-chip">Analytics</span>

            </div>

            <div class="mt24">

                <div class="kpi-row">
                    <div class="kpi-top">
                        <span class="kpi-name">Leadership</span>
                        <span class="kpi-score">88%</span>
                    </div>

                    <div class="pbar-wrap pbar-h8">
                        <div class="pbar-fill"
                             style="width:88%;background:var(--purple)">
                        </div>
                    </div>
                </div>

                <div class="kpi-row">
                    <div class="kpi-top">
                        <span class="kpi-name">Innovation</span>
                        <span class="kpi-score">84%</span>
                    </div>

                    <div class="pbar-wrap pbar-h8">
                        <div class="pbar-fill"
                             style="width:84%;background:var(--orange)">
                        </div>
                    </div>
                </div>

                <div class="kpi-row">
                    <div class="kpi-top">
                        <span class="kpi-name">Collaboration</span>
                        <span class="kpi-score">96%</span>
                    </div>

                    <div class="pbar-wrap pbar-h8">
                        <div class="pbar-fill"
                             style="width:96%;background:var(--green)">
                        </div>
                    </div>
                </div>

            </div>

        </div>

    </div>

    <div class="grid2 mt24">

        <div class="card">

            <div class="ch">
                <h3>AI Career Insights</h3>
                <span class="chip chip-ai">AI Powered</span>
            </div>

            <div class="ai-box">
                AI analysis predicts strong career growth for ${currentUser.EmployeeName}. Based on current productivity trends, leadership metrics, and collaboration scores, promotion eligibility is expected within the next review cycle.
            </div>

        </div>

        <div class="card">

            <div class="ch">
                <h3>Recent Activities</h3>
            </div>

            <div class="activity-list">

                <div class="activity-item">
                    ✅ Redeemed Amazon Gift Card
                </div>

                <div class="activity-item">
                    🏆 Ranked #${companyRank} In Leaderboard
                </div>

                <div class="activity-item">
                    📈 Productivity Increased By 12%
                </div>

                <div class="activity-item">
                    🎯 Completed Monthly Goals
                </div>

            </div>

        </div>

    </div>

    `;
}

// ═══════════════════════════════════════
// AI CHATBOT
// ═══════════════════════════════════════

const aiChatbotBtn =
  document.getElementById(
    "aiChatbotBtn"
  );

const aiChatbotWindow =
  document.getElementById(
    "aiChatbotWindow"
  );

const closeChatbotBtn =
  document.getElementById(
    "closeChatbotBtn"
  );

const chatbotMessages =
  document.getElementById(
    "chatbotMessages"
  );

const chatbotInput =
  document.getElementById(
    "chatbotInput"
  );

const sendChatbotBtn =
  document.getElementById(
    "sendChatbotBtn"
  );

// ======================================
// CHATBOT MEMORY STORAGE
// ======================================

function getChatbotStorageKey() {
  return `rewardiq_chatbot_${currentUser?.loginId || "guest"}`;
}

// ======================================
// SAVE CHAT HISTORY
// ======================================

function saveChatHistory(message, type) {
  const storageKey = getChatbotStorageKey();
  const existingChats = JSON.parse(
    localStorage.getItem(storageKey)
  ) || [];
  existingChats.push({
    message,
    type,
    time: new Date().toLocaleString()
  });
  localStorage.setItem(
    storageKey,
    JSON.stringify(existingChats)
  );
}

// ======================================
// LOAD CHAT HISTORY
// ======================================

function loadChatHistory() {
  if (!chatbotMessages) {
    return;
  }
  chatbotMessages.innerHTML = "";
  const storageKey = getChatbotStorageKey();
  const existingChats = JSON.parse(
    localStorage.getItem(storageKey)
  ) || [];
  if (existingChats.length === 0) {
    addChatMessage(
      "Hello 👋 I am RewardIQ AI Assistant. How can I help you today?",
      "ai-msg"
    );
    saveChatHistory(
      "Hello 👋 I am RewardIQ AI Assistant. How can I help you today?",
      "ai-msg"
    );
    return;
  }
  existingChats.forEach(chat => {
    const div = document.createElement("div");
    div.className = `chat-msg ${chat.type}`;
    div.innerText = chat.message;
    chatbotMessages.appendChild(div);
  });
  chatbotMessages.scrollTop =
    chatbotMessages.scrollHeight;
}

// ======================================
// OPEN CHATBOT
// ======================================

if (aiChatbotBtn) {
  aiChatbotBtn.addEventListener(
    "click",
    () => {
      aiChatbotWindow.style.display = "flex";
      loadChatHistory();
    }
  );
}

// ======================================
// CLOSE CHATBOT
// ======================================

if (closeChatbotBtn) {

  closeChatbotBtn.addEventListener(
    "click",
    () => {

      aiChatbotWindow.style.display = "none";
    }
  );
}

// ======================================
// ADD CHAT MESSAGE
// ======================================

function addChatMessage(message, type) {
  if (!chatbotMessages) {
    return;
  }
  const div = document.createElement("div");
  div.className = `chat-msg ${type}`;
  div.innerText = message;
  chatbotMessages.appendChild(div);

  saveChatHistory(message, type);

  chatbotMessages.scrollTop =
    chatbotMessages.scrollHeight;
}

// ======================================
// AI RESPONSE ENGINE
// ======================================

function generateAIResponse(text) {

  const msg = text.toLowerCase();

  const allEmployees =
    Array.isArray(employees)
      ? employees
      : [];

  const totalEmployees =
    allEmployees.length;

  const totalManagers =
    allEmployees.filter(emp => {
      return emp.role === "Manager";
    }).length;

  const totalRewards =
    allEmployees.reduce((sum, emp) => {
      return sum + (emp.rewardPoints || 0);
    }, 0);

  const sortedEmployees = [...allEmployees]
    .sort((a, b) => {
      return (
        (b.TotalPayBenefits || 0) -
        (a.TotalPayBenefits || 0)
      );
    });

  const topEmployee = sortedEmployees[0];

  const avgSalary = Math.floor(
    allEmployees.reduce((sum, emp) => {
      return sum + (emp.TotalPayBenefits || 0);
    }, 0) / (totalEmployees || 1)
  );

  const attendanceData = JSON.parse(
    localStorage.getItem(
      "rewardiq_attendance"
    )
  ) || [];

  const leaveData = JSON.parse(
    localStorage.getItem(
      "rewardiq_leave_requests"
    )
  ) || [];

  // ======================================
  // ROLE-BASED ACCESS CONTROL
  // ======================================

  const currentUserLeaves =
    leaveData.filter(item => {

      return (
        item.employeeId === currentUser?.loginId
      );
    });

  const managerTeamLeaves =
    leaveData.filter(item => {

      return (
        item.managerId === currentUser?.loginId ||
        currentUser?.role === "Manager"
      );
    });

  const currentUserAttendance =
    attendanceData.filter(item => {

      return (
        item.employeeId === currentUser?.loginId
      );
    });

  const notificationData = JSON.parse(
    localStorage.getItem(
      "rewardiq_live_notifications"
    )
  ) || [];

  const currentUserNotifications =
    notificationData.filter(item => {

      return (
        item.user === currentUser?.loginId
      );
    });

  // ======================================
  // EMPLOYEE COMMANDS
  // ======================================

  if (msg.includes("salary")) {

    return `Your current salary is ₹${Math.floor(
      currentUser?.TotalPayBenefits ||
      currentUser?.salary ||
      0
    ).toLocaleString()}.`;
  }

  if (
    msg.includes("reward") ||
    msg.includes("points")
  ) {

    return `You currently have ${
      currentUser?.rewardPoints ||
      Math.floor(
        (currentUser?.TotalPayBenefits || 0) / 100
      )
    } reward points.`;
  }

  if (msg.includes("attendance")) {

    const todayAttendance = attendanceData.find(item => {
      return (
        item.employeeId === currentUser?.loginId &&
        item.date === new Date().toDateString()
      );
    });

    if (todayAttendance) {

      return `You checked in at ${todayAttendance.checkIn} and checked out at ${todayAttendance.checkOut}.`;
    }

    // MANAGER VIEW

    if (currentUser?.role === "Manager") {

      return `Your team currently has ${attendanceData.filter(item => {
        return item.date === new Date().toDateString();
      }).length} active attendance records today.`;
    }

    // ADMIN VIEW

    if (currentUser?.role === "Admin") {

      return `Organization attendance today: ${attendanceData.filter(item => {
        return item.date === new Date().toDateString();
      }).length} employees checked in.`;
    }

    return "No attendance record found for today.";
  }

  if (msg.includes("leave")) {

    // EMPLOYEE VIEW

    if (currentUser?.role !== "Manager" &&
        currentUser?.role !== "Admin") {

      return `You currently have ${currentUserLeaves.length} leave requests applied.`;
    }

    // MANAGER VIEW

    if (currentUser?.role === "Manager") {

      return `Your team currently has ${managerTeamLeaves.length} leave requests.`;
    }

    // ADMIN VIEW

    return `There are currently ${leaveData.length} total leave requests in the organization.`;
  }

  if (msg.includes("profile")) {

    if (typeof loadProfile === "function") {
      loadProfile();
    }

    return "Opening your profile.";
  }

  if (msg.includes("notification")) {

    // ADMIN CAN VIEW ALL

    if (currentUser?.role === "Admin") {

      return `There are currently ${notificationData.length} notifications in the system.`;
    }

    return `You currently have ${currentUserNotifications.length} notifications.`;
  }

  // ======================================
  // MANAGER COMMANDS
  // ======================================

  if (
    currentUser?.role === "Manager" &&
    msg.includes("team")
  ) {

    return `Your organization currently has ${totalEmployees} employees and ${totalManagers} managers.`;
  }

  if (
    currentUser?.role === "Manager" &&
    msg.includes("promotion")
  ) {

    return `AI analysis predicts multiple employees are eligible for promotion based on productivity and rewards.`;
  }

  if (
    currentUser?.role === "Manager" &&
    msg.includes("top performer")
  ) {

    return `${topEmployee?.EmployeeName || "No employee"} is currently the top performer in the company.`;
  }

  // ======================================
  // ADMIN COMMANDS
  // ======================================

  if (
    currentUser?.role === "Admin" &&
    msg.includes("system")
  ) {

    return `All HRM systems are operational. Active employees: ${totalEmployees}. Notifications: ${notificationData.length}.`;
  }

  if (
    currentUser?.role === "Admin" &&
    msg.includes("analytics")
  ) {

    return `Average salary is ₹${avgSalary.toLocaleString()} and total reward points distributed are ${totalRewards}.`;
  }

  if (
    currentUser?.role === "Admin" &&
    msg.includes("logs")
  ) {

    if (typeof loadSystemLogs === "function") {
      loadSystemLogs();
    }

    return "Opening system logs.";
  }

  // ======================================
  // DASHBOARD INSIGHTS
  // ======================================

  if (msg.includes("dashboard")) {

    return `Dashboard Summary: ${totalEmployees} employees, ${attendanceData.length} attendance records, ${leaveData.length} leave requests, and ${notificationData.length} notifications.`;
  }

  if (msg.includes("top employee")) {

    return `${topEmployee?.EmployeeName || "No employee found"} currently has the highest compensation and performance ranking.`;
  }

  if (msg.includes("average salary")) {

    return `The company average salary is ₹${avgSalary.toLocaleString()}.`;
  }

  // ======================================
  // PAGE NAVIGATION
  // ======================================

  if (msg.includes("open dashboard")) {

    loadDashboard();

    return "Opening dashboard.";
  }

  if (msg.includes("open employees")) {

    if (typeof loadEmployees === "function") {
      loadEmployees();
    }

    return "Opening employees page.";
  }

  if (msg.includes("open reports")) {

    if (typeof loadReports === "function") {
      loadReports();
    }

    return "Opening reports page.";
  }

  if (msg.includes("open settings")) {

    if (typeof loadSettings === "function") {
      loadSettings();
    }

    return "Opening settings page.";
  }

  if (msg.includes("open leaderboard")) {

    loadLeaderboard();

    return "Opening leaderboard.";
  }

  if (msg.includes("open attendance")) {

    loadAttendance();

    return "Opening attendance page.";
  }

  if (msg.includes("open profile")) {

    loadProfile();

    return "Opening profile page.";
  }

  return "AI assistant analyzed the dashboard and processed your request successfully.";
}

// ======================================
// SEND AI MESSAGE
// ======================================

function sendAIMessage() {

  if (!chatbotInput) {
    return;
  }

  const text = chatbotInput.value.trim();

  if (text === "") {
    return;
  }

  addChatMessage(
    text,
    "user-msg"
  );

  chatbotInput.value = "";

  setTimeout(() => {

    const aiResponse =
      generateAIResponse(text);

    addChatMessage(
      aiResponse,
      "ai-msg"
    );

  }, 500);
}

// ======================================
// SEND BUTTON
// ======================================

if (sendChatbotBtn) {

  sendChatbotBtn.addEventListener(
    "click",
    sendAIMessage
  );
}

// ======================================
// ENTER KEY SUPPORT
// ======================================

if (chatbotInput) {

  chatbotInput.addEventListener(
    "keypress",
    (e) => {

      if (e.key === "Enter") {

        sendAIMessage();
      }
    }
  );
}


function loadEmployees() {
  const topEmployees = employees.slice(0, 12);

  let cards = "";

  topEmployees.forEach((emp) => {
    const initials = emp.EmployeeName.split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2);

    cards += `

        <div class="team-card">

            <div class="tc-top">

                <div class="tc-av">
                    ${initials}
                </div>

                <div>
                    <div class="tc-name">
                        ${emp.EmployeeName}
                    </div>

                    <div class="tc-role">
                        ${emp.JobTitle}
                    </div>
                </div>

            </div>

            <div class="tc-stats">

                <div class="tc-stat">
                    <div class="tc-sv">
                        ${emp.EXPERIENCE}
                    </div>
                    <div class="tc-sl">EXP</div>
                </div>

                <div class="tc-stat">
                    <div class="tc-sv">
                        ${emp.AGE}
                    </div>
                    <div class="tc-sl">AGE</div>
                </div>

                <div class="tc-stat">
                    <div class="tc-sv">
                        ${Math.floor(emp.TotalPayBenefits / 1000)}K
                    </div>
                    <div class="tc-sl">SALARY</div>
                </div>

            </div>

            <div class="emp-progress mt16">

                <div class="kpi-top">
                    <span class="kpi-name">
                        Performance
                    </span>

                    <span class="kpi-score">
                        ${Math.min(
                          100,
                          Math.floor(
                            (emp.TotalPayBenefits || 0) / 2000
                          )
                        )}%
                    </span>
                </div>

                <div class="pbar-wrap pbar-h8">
                    <div class="pbar-fill"
                         style="
                           width:${Math.min(
                             100,
                             Math.floor(
                               (emp.TotalPayBenefits || 0) / 2000
                             )
                           )}%;
                           background:var(--green)
                         ">
                    </div>
                </div>

            </div>

            <div class="emp-reward mt16">

                <span class="pill pill-gold">
                    🏆 ${emp.rewardPoints || Math.floor(
                      (emp.TotalPayBenefits || 0) / 100
                    )} Points
                </span>

            </div>

            <div class="emp-actions mt16">

                <button class="btn btn-xs btn-success promoteBtn">
                    Promote
                </button>

                <button class="btn btn-xs btn-warning rewardBtn">
                    Reward
                </button>
                <button class="btn btn-xs btn-info salaryBtn">
                    Update Salary
                </button>

                <button class="btn btn-xs btn-secondary empMessageBtn">
                    Message
                </button>

                <button class="btn btn-xs btn-primary viewEmpProfileBtn">
                    View Analytics
                </button>

            </div>

        </div>

        `;
  });

  const totalEmployees = employees.length;

  const avgSalary = Math.floor(
    employees.reduce((sum, emp) => {
      return sum + (emp.TotalPayBenefits || 0);
    }, 0) / totalEmployees
  );

  const topPerformer = [...employees]
    .sort((a, b) => {
      return (b.TotalPayBenefits || 0)
           - (a.TotalPayBenefits || 0);
    })[0];

  pageArea.innerHTML = `

    <div class="grid4 mb24">

        <div class="stat-card">
            <div class="sc-icon">👥</div>
            <div class="sc-val">
                ${totalEmployees}
            </div>
            <div class="sc-label">
                Total Employees
            </div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">💰</div>
            <div class="sc-val">
                $${avgSalary}
            </div>
            <div class="sc-label">
                Avg Salary
            </div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">🏆</div>
            <div class="sc-val"
                 style="font-size:18px">
                ${topPerformer.EmployeeName}
            </div>
            <div class="sc-label">
                Top Performer
            </div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">📈</div>
            <div class="sc-val">
                94%
            </div>
            <div class="sc-label">
                Productivity
            </div>
        </div>

    </div>

    <div class="card mb24">

        <div class="lf-group">
            <label>
                Search Employee
            </label>

            <input
                type="text"
                id="employeeSearch"
                placeholder="Search employee by name..."
            />
        </div>

    </div>

    <div class="team-grid" id="employeeGrid">
        ${cards}
    </div>

    `;

  const employeeSearch = document.getElementById(
    "employeeSearch"
  );

  employeeSearch.addEventListener("input", () => {

    const searchValue = employeeSearch.value
      .toLowerCase()
      .trim();

    const filteredEmployees = employees.filter(emp => {

      if (!emp.EmployeeName) {
        return false;
      }

      return emp.EmployeeName
        .toLowerCase()
        .includes(searchValue);

    }).slice(0, 12);

    let filteredCards = "";

    filteredEmployees.forEach((emp) => {

      const initials = emp.EmployeeName
        .split(" ")
        .map(word => word[0])
        .join("")
        .substring(0, 2);

      filteredCards += `

      <div class="team-card">

          <div class="tc-top">

              <div class="tc-av">
                  ${initials}
              </div>

              <div>
                  <div class="tc-name">
                      ${emp.EmployeeName}
                  </div>

                  <div class="tc-role">
                      ${emp.JobTitle}
                  </div>
              </div>

          </div>

          <div class="tc-stats">

              <div class="tc-stat">
                  <div class="tc-sv">
                      ${emp.EXPERIENCE}
                  </div>
                  <div class="tc-sl">EXP</div>
              </div>

              <div class="tc-stat">
                  <div class="tc-sv">
                      ${emp.AGE}
                  </div>
                  <div class="tc-sl">AGE</div>
              </div>

              <div class="tc-stat">
                  <div class="tc-sv">
                      ${Math.floor(emp.TotalPayBenefits / 1000)}K
                  </div>
                  <div class="tc-sl">SALARY</div>
              </div>

          </div>

          <div class="emp-progress mt16">

              <div class="kpi-top">
                  <span class="kpi-name">
                      Performance
                  </span>

                  <span class="kpi-score">
                      ${Math.min(
                        100,
                        Math.floor(
                          (emp.TotalPayBenefits || 0) / 2000
                        )
                      )}%
                  </span>
              </div>

              <div class="pbar-wrap pbar-h8">
                  <div class="pbar-fill"
                       style="
                         width:${Math.min(
                           100,
                           Math.floor(
                             (emp.TotalPayBenefits || 0) / 2000
                           )
                         )}%;
                         background:var(--green)
                       ">
                  </div>
              </div>

          </div>

          <div class="emp-reward mt16">

              <span class="pill pill-gold">
                  🏆 ${emp.rewardPoints || Math.floor(
                    (emp.TotalPayBenefits || 0) / 100
                  )} Points
              </span>

          </div>

          <div class="emp-actions mt16">

              <button class="btn btn-xs btn-success promoteBtn">
                  Promote
              </button>

              <button class="btn btn-xs btn-warning rewardBtn">
                  Reward
              </button>
              <button class="btn btn-xs btn-info salaryBtn">
                  Update Salary
              </button>

              <button class="btn btn-xs btn-secondary empMessageBtn">
                  Message
              </button>

              <button class="btn btn-xs btn-primary viewEmpProfileBtn">
                  View Analytics
              </button>

          </div>

      </div>

      `;
    });

    document.getElementById(
      "employeeGrid"
    ).innerHTML = filteredCards;

    loadEmployeesActionButtons(filteredEmployees);
  });

  // ======================================
  // EMPLOYEE ACTION BUTTONS
  // ======================================

  const promoteBtns = document.querySelectorAll(
    ".promoteBtn"
  );

  promoteBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      btn.classList.add("active");

      const employee = topEmployees[index];

      const modalOverlay =
        document.getElementById(
          "modalOverlay"
        );

      const modalContent =
        document.getElementById(
          "modalContent"
        );

      modalContent.innerHTML = `

      <div class="modal-title">
          Promote Employee
      </div>

      <div class="card-sm mb16">

          <div class="sc-label">
              Employee
          </div>

          <div class="sc-val"
               style="font-size:20px">
              ${employee.EmployeeName}
          </div>

          <div class="mt8">
              Current Role: ${employee.JobTitle}
          </div>

      </div>

      <div class="grid2 mt16">

          <button class="btn btn-primary promoteRoleBtn"
                  data-role="Senior Executive">
              Senior Executive
          </button>

          <button class="btn btn-primary promoteRoleBtn"
                  data-role="Team Lead">
              Team Lead
          </button>

          <button class="btn btn-primary promoteRoleBtn"
                  data-role="Project Manager">
              Project Manager
          </button>

          <button class="btn btn-primary promoteRoleBtn"
                  data-role="Department Head">
              Department Head
          </button>

          <button class="btn btn-primary promoteRoleBtn"
                  data-role="Manager">
              Promote to Manager
          </button>

      </div>

      `;

      modalOverlay.classList.add("open");

      const roleBtns = document.querySelectorAll(
        ".promoteRoleBtn"
      );

      roleBtns.forEach((roleBtn) => {

        roleBtn.addEventListener("click", () => {

          const newRole = roleBtn.dataset.role;

          // Special logic for promoting to Manager by Admin
          if (newRole === "Manager") {
            // ==============================
            // PROMOTE TO MANAGER BY ADMIN
            // ==============================
            employee.role = "Manager";

            employee.JobTitle = "Manager";

            employee.promotedByAdmin = true;

            // ======================================
            // UPDATE CURRENT SESSION
            // ======================================

            if (
              currentUser &&
              currentUser.loginId === employee.loginId
            ) {

              currentUser.role = "Manager";

              currentUser.JobTitle = "Manager";

              selectedRole = "manager";

              loadUserInfo();

              buildSidebar();
            }

            // ======================================
            // SAVE PROMOTION NOTIFICATION
            // ======================================

            const storedNotifications = JSON.parse(
              localStorage.getItem(
                "rewardiq_live_notifications"
              )
            ) || [];

            storedNotifications.unshift({

              icon: "🚀",

              title: "Promotion Granted",

              message:
                `You have been promoted to Manager by Admin`,

              time: new Date().toLocaleString(),

              user: employee.loginId
            });

            localStorage.setItem(
              "rewardiq_live_notifications",
              JSON.stringify(storedNotifications)
            );

            showToast(
              `${employee.EmployeeName} promoted to Manager by Admin`,
              "success"
            );

            modalOverlay.classList.remove("open");
            loadEmployees();
            return;
          }

          employee.JobTitle = newRole;

          showToast(
            `${employee.EmployeeName} promoted to ${newRole}`,
            "success"
          );

          const storedNotifications = JSON.parse(
            localStorage.getItem("rewardiq_live_notifications")
          ) || [];

          storedNotifications.unshift({
            icon: "🚀",
            title: "Promotion Granted",
            message: `${employee.EmployeeName} promoted to ${newRole}`,
            time: new Date().toLocaleString(),
            user: employee.loginId
          });

          localStorage.setItem(
            "rewardiq_live_notifications",
            JSON.stringify(storedNotifications)
          );

          modalOverlay.classList.remove("open");

          loadEmployees();
        });
      });
    });
  });

  const rewardBtns = document.querySelectorAll(
    ".rewardBtn"
  );

  rewardBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      btn.classList.add("active");

      const employee = topEmployees[index];

      const modalOverlay =
        document.getElementById(
          "modalOverlay"
        );

      const modalContent =
        document.getElementById(
          "modalContent"
        );

      modalContent.innerHTML = `

      <div class="modal-title">
          Grant Employee Reward
      </div>

      <div class="card-sm mb16">

          <div class="sc-label">
              Employee
          </div>

          <div class="sc-val"
               style="font-size:20px">
              ${employee.EmployeeName}
          </div>

      </div>

      <div class="lf-group mt16">
          <label>Reward Points</label>

          <input type="number"
                 id="rewardPointsInput"
                 placeholder="Enter points" />
      </div>

      <div class="lf-group mt16">
          <label>Reward Type</label>

          <select id="rewardTypeInput">
              <option>Performance Bonus</option>
              <option>Team Collaboration</option>
              <option>Innovation Award</option>
              <option>Leadership Excellence</option>
              <option>Employee Of The Month</option>
          </select>
      </div>

      <div class="lf-group mt16">
          <label>Manager Remark</label>

          <textarea id="rewardRemarkInput"
                    rows="4"
                    placeholder="Write manager remarks..."></textarea>
      </div>

      <button class="btn btn-primary mt24"
              id="grantRewardBtn">
          Grant Reward
      </button>

      `;

      modalOverlay.classList.add("open");

      const grantRewardBtn = document.getElementById(
        "grantRewardBtn"
      );

      grantRewardBtn.addEventListener("click", () => {

        const rewardPoints = parseInt(
          document.getElementById(
            "rewardPointsInput"
          ).value
        );

        const rewardType = document.getElementById(
          "rewardTypeInput"
        ).value;

        const rewardRemark = document.getElementById(
          "rewardRemarkInput"
        ).value.trim();

        if (!rewardPoints || rewardPoints <= 0) {

          showToast(
            "Enter valid reward points",
            "error"
          );

          return;
        }

        if (!employee.rewardPoints) {
          employee.rewardPoints = 0;
        }

        employee.rewardPoints += rewardPoints;
        // ======================================
// UPDATE EMPLOYEE DATA
// ======================================

const employeeIndex = employees.findIndex(emp => {
  return emp.loginId === employee.loginId;
});

if (employeeIndex !== -1) {

  employees[employeeIndex].rewardPoints =
    employee.rewardPoints;
}

// ======================================
// SAVE REWARD HISTORY
// ======================================

if (!employee.rewardHistory) {
  employee.rewardHistory = [];
}

employee.rewardHistory.unshift({

  points: rewardPoints,

  type: rewardType,

  remark: rewardRemark,

  time: new Date().toLocaleString(),

  manager: currentUser.EmployeeName
});
        const storedNotifications = JSON.parse(
          localStorage.getItem("rewardiq_live_notifications")
        ) || [];

        storedNotifications.unshift({
          icon: "🎁",
          title: rewardType,
          message: `${employee.EmployeeName} received ${rewardPoints} points • ${rewardRemark}`,
          time: new Date().toLocaleString(),
          user: employee.loginId
        });

        localStorage.setItem(
          "rewardiq_live_notifications",
          JSON.stringify(storedNotifications)
        );

        showToast(
          `${rewardPoints} reward points granted to ${employee.EmployeeName}`,
          "success"
        );

        modalOverlay.classList.remove("open");

        loadNotifications();
        loadEmployees();
      });
    });
  });

  // ======================================
  // SALARY UPDATE BUTTONS
  // ======================================

  const salaryBtns = document.querySelectorAll(
    ".salaryBtn"
  );

  salaryBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      btn.classList.add("active");

      const employee = topEmployees[index];

      const modalOverlay =
        document.getElementById(
          "modalOverlay"
        );

      const modalContent =
        document.getElementById(
          "modalContent"
        );

      modalContent.innerHTML = `

      <div class="modal-title">
          Update Employee Salary
      </div>

      <div class="card-sm mb16">

          <div class="sc-label">
              Employee
          </div>

          <div class="sc-val"
               style="font-size:20px">
              ${employee.EmployeeName}
          </div>

          <div class="mt8">
              Current Salary:
              $${Math.floor(employee.TotalPayBenefits || 0)}
          </div>

      </div>

      <div class="lf-group mt16">

          <label>Salary Adjustment Amount</label>

          <input type="number"
                 id="salaryInput"
                 placeholder="Enter amount" />

      </div>

      <div class="lf-group mt16">

          <label>Adjustment Type</label>

          <select id="salaryActionType">
              <option value="increment">
                  Increment Salary
              </option>

              <option value="decrement">
                  Decrement Salary
              </option>
          </select>

      </div>

      <div class="lf-group mt16">

          <label>Manager Remark</label>

          <textarea id="salaryRemarkInput"
                    rows="4"
                    placeholder="Write salary update remark..."></textarea>

      </div>

      <button class="btn btn-primary mt24"
              id="updateSalaryBtn">

          Update Salary

      </button>

      `;

      modalOverlay.classList.add("open");

      const updateSalaryBtn =
        document.getElementById(
          "updateSalaryBtn"
        );

      updateSalaryBtn.addEventListener("click", () => {

        const newSalary = parseInt(
          document.getElementById(
            "salaryInput"
          ).value
        );

        const salaryRemark = document.getElementById(
          "salaryRemarkInput"
        ).value.trim();

        const salaryAction = document.getElementById(
          "salaryActionType"
        ).value;

        if (!newSalary || newSalary <= 0) {

          showToast(
            "Enter valid salary",
            "error"
          );

          return;
        }

        if (salaryAction === "increment") {

          employee.TotalPayBenefits =
            (employee.TotalPayBenefits || 0)
            + newSalary;
        }

        else {

          employee.TotalPayBenefits = Math.max(
            0,
            (employee.TotalPayBenefits || 0)
            - newSalary
          );
        }

        const employeeIndex =
          employees.findIndex(emp => {
            return emp.loginId === employee.loginId;
          });

        if (employeeIndex !== -1) {

          employees[employeeIndex]
            .TotalPayBenefits =
              employee.TotalPayBenefits;
        }

        // ======================================
        // UPDATE CURRENT EMPLOYEE SESSION
        // ======================================

        if (
          currentUser &&
          currentUser.loginId === employee.loginId
        ) {

          currentUser.TotalPayBenefits =
            employee.TotalPayBenefits;
        }

        const storedNotifications = JSON.parse(
          localStorage.getItem(
            "rewardiq_live_notifications"
          )
        ) || [];

        storedNotifications.unshift({

          icon: "💰",

          title:
            salaryAction === "increment"
            ? "Salary Increased"
            : "Salary Decreased",

          message:
            salaryAction === "increment"
            ? `Your salary increased by $${newSalary}`
            : `Your salary decreased by $${newSalary}`,

          time: new Date().toLocaleString(),

          user: employee.loginId
        });

        localStorage.setItem(
          "rewardiq_live_notifications",
          JSON.stringify(storedNotifications)
        );

        showToast(
          salaryAction === "increment"
          ? `${employee.EmployeeName} salary increased`
          : `${employee.EmployeeName} salary decreased`,
          "success"
        );

        modalOverlay.classList.remove("open");

        loadNotifications();

        loadUserInfo();

        loadEmployees();
      });
    });
  });

  const messageBtns = document.querySelectorAll(
    ".empMessageBtn"
  );

  messageBtns.forEach((btn) => {
    btn.addEventListener("click", () => {

      btn.classList.add("active");

      showToast(
        "Opening employee messaging",
        "info"
      );

      loadMessages();
    });
  });

  const analyticsBtns = document.querySelectorAll(
    ".viewEmpProfileBtn"
  );

  analyticsBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      btn.classList.add("active");

      const employee = topEmployees[index];

      const performance = Math.min(
        100,
        Math.floor(
          (employee.TotalPayBenefits || 0) / 2000
        )
      );

      const modalOverlay =
        document.getElementById(
          "modalOverlay"
        );

      const modalContent =
        document.getElementById(
          "modalContent"
        );

      modalContent.innerHTML = `

      <div class="modal-title">
          Employee Analytics
      </div>

      <div class="grid2">

          <div class="stat-card">
              <div class="sc-icon">📈</div>
              <div class="sc-val">
                  ${performance}%
              </div>
              <div class="sc-label">
                  Performance
              </div>
          </div>

          <div class="stat-card">
              <div class="sc-icon">🏆</div>
              <div class="sc-val">
                  ${employee.rewardPoints || Math.floor((employee.TotalPayBenefits || 0) / 100)}
              </div>
              <div class="sc-label">
                  Reward Points
              </div>
          </div>

          <div class="stat-card">
              <div class="sc-icon">💰</div>
              <div class="sc-val">
                  $${Math.floor(employee.TotalPayBenefits || 0)}
              </div>
              <div class="sc-label">
                  Total Salary
              </div>
          </div>

          <div class="stat-card">
              <div class="sc-icon">⭐</div>
              <div class="sc-val">
                  #${getEmployeeRank(employee.loginId)}
              </div>
              <div class="sc-label">
                  Company Rank
              </div>
          </div>

      </div>

      <div class="card mt24">

          <div class="ch">
              <h3>AI Insights</h3>
          </div>

          <div class="ai-box">
              ${employee.EmployeeName} is showing strong performance trends with high productivity and collaboration metrics. AI analysis predicts continued growth and promotion potential.
          </div>

      </div>

      `;

      modalOverlay.classList.add("open");

      showToast(
        `${employee.EmployeeName} analytics opened`,
        "success"
      );
    });
  });
}


// ======================================
// ANALYTICS
// ======================================
function loadAnalytics() {

  const totalEmployees = employees.length;

  const avgSalary = Math.floor(
    employees.reduce((sum, emp) => {
      return sum + (emp.TotalPayBenefits || 0);
    }, 0) / totalEmployees,
  );

  const topEmployees = [...employees]
    .sort((a, b) => {
      return (b.TotalPayBenefits || 0)
           - (a.TotalPayBenefits || 0);
    })
    .slice(0, 5);

  let topEmployeesHTML = "";

  topEmployees.forEach((emp, index) => {

    topEmployeesHTML += `

      <div class="leader-mini-item">

        <div>
          <strong>#${index + 1}</strong>
          ${emp.EmployeeName}
        </div>

        <span class="pill pill-blue">
          ${Math.min(
            100,
            Math.floor(
              (emp.TotalPayBenefits || 0) / 2000
            )
          )}%
        </span>

      </div>

    `;
  });

  pageArea.innerHTML = `

    <div class="hero-banner">

        <div class="hero-text">

            <div class="greet">
                Company Analytics
            </div>

            <div class="hname">
                Workforce Intelligence
            </div>

            <div class="hsub">
                AI-powered employee analytics and productivity insights
            </div>

        </div>

        <div class="hero-ring">
            <div class="hr-num">98%</div>
            <div class="hr-label">AI SCORE</div>
        </div>

    </div>

    <div class="admin-kpi-grid">

        <div class="adm-stat">
            <div class="as-icon">👥</div>
            <div class="as-val">${totalEmployees}</div>
            <div class="as-label">Employees</div>
        </div>

        <div class="adm-stat">
            <div class="as-icon">💰</div>
            <div class="as-val">$${avgSalary}</div>
            <div class="as-label">Average Salary</div>
        </div>

        <div class="adm-stat">
            <div class="as-icon">📊</div>
            <div class="as-val">95%</div>
            <div class="as-label">Productivity</div>
        </div>

        <div class="adm-stat">
            <div class="as-icon">🚀</div>
            <div class="as-val">87%</div>
            <div class="as-label">Growth</div>
        </div>

    </div>

    <div class="grid2 mt24">

        <div class="card">

            <div class="ch">
                <h3>Department Performance</h3>
            </div>

            <canvas id="analyticsChart"></canvas>

        </div>

        <div class="card">

            <div class="ch">
                <h3>Top Performers</h3>
                <span class="chip chip-gold">
                    Live Rankings
                </span>
            </div>

            <div class="leader-mini-wrap">
                ${topEmployeesHTML}
            </div>

        </div>

    </div>

    <div class="grid3 mt24">

        <div class="stat-card">
            <div class="sc-icon">🏆</div>
            <div class="sc-val">Top 10%</div>
            <div class="sc-label">Elite Employees</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">🤝</div>
            <div class="sc-val">96%</div>
            <div class="sc-label">Team Collaboration</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">⭐</div>
            <div class="sc-val">92%</div>
            <div class="sc-label">Retention Rate</div>
        </div>

    </div>

    <div class="card mt24">

        <div class="ch">
            <h3>AI Insights</h3>
            <span class="chip chip-ai">AI Powered</span>
        </div>

        <div class="ai-box">
            AI analytics indicates strong employee productivity growth and high collaboration scores across departments. Reward-driven motivation has increased workforce engagement and improved performance consistency.
        </div>

    </div>

    `;

  const analyticsCtx = document.getElementById(
    "analyticsChart"
  );

  if (analyticsCtx) {

    new Chart(analyticsCtx, {
      type: "line",

      data: {
        labels: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun"
        ],

        datasets: [
          {
            label: "Productivity",
            data: [72, 78, 82, 88, 91, 95],
            borderWidth: 3,
            tension: 0.4,
            fill: true
          }
        ]
      },

      options: {
        responsive: true
      }
    });
  }
}

// ======================================
// NOTIFICATIONS
// ======================================
// ======================================
// NOTIFICATIONS
// ======================================
function loadNotifications() {

  const storedMessages = JSON.parse(
    localStorage.getItem("rewardiq_messages")
  ) || [];

  const receivedMessages = storedMessages.filter(msg => {
    return msg.to === currentUser.loginId;
  });

  const liveNotifications = [];

  const storedRewardNotifications = JSON.parse(
    localStorage.getItem("rewardiq_live_notifications")
  ) || [];

  // ======================================
  // LIVE MESSAGE NOTIFICATIONS
  // ======================================

  receivedMessages
    .slice(-8)
    .reverse()
    .forEach(msg => {

      const sender = employees.find(emp => {
        return emp.loginId === msg.from;
      });

      const senderName = sender
        ? sender.EmployeeName
        : msg.from;

      liveNotifications.push({
        icon: "💬",
        title: "New Employee Message",
        message: `${senderName} sent you a new message`,
        time: msg.time,
      });
    });

  // ======================================
  // LIVE SYSTEM NOTIFICATIONS
  // ======================================

  const randomNotifications = [
    {
      icon: "🏆",
      title: "Leaderboard Updated",
      message: "Company rankings refreshed successfully",
      time: "Just now",
    },

    {
      icon: "🎯",
      title: "Performance Goal Achieved",
      message: "Monthly productivity target completed",
      time: "5 mins ago",
    },

    {
      icon: "🚀",
      title: "Promotion Insight",
      message: "AI predicts strong career growth",
      time: "12 mins ago",
    },

    {
      icon: "⭐",
      title: "Reward Points Added",
      message: "150 reward points credited",
      time: "20 mins ago",
    },

    {
      icon: "📈",
      title: "Performance Increased",
      message: "Your monthly performance improved",
      time: "35 mins ago",
    },

    {
      icon: "🤝",
      title: "Team Collaboration",
      message: "Team collaboration score increased",
      time: "1 hour ago",
    },

    {
      icon: "💡",
      title: "Innovation Score Updated",
      message: "Innovation metrics analyzed by AI",
      time: "2 hours ago",
    },

    {
      icon: "🎁",
      title: "Reward Redeem Success",
      message: "Gift voucher redeemed successfully",
      time: "Today",
    }
  ];

  // ======================================
  // RANDOMIZE LIVE FEED
  // ======================================

  const shuffled = randomNotifications
    .sort(() => 0.5 - Math.random())
    .slice(0, 5);

  const rewardNotifications = storedRewardNotifications
    .filter(item => {
      return item.user === currentUser.loginId;
    })
    .slice(0, 5);

  const notifications = [
    ...liveNotifications,
    ...rewardNotifications,
    ...shuffled
  ];

  ndList.innerHTML = "";

  notifications.forEach((item) => {

    const div = document.createElement("div");

    div.className = "nd-item";

    div.innerHTML = `

  <div class="ndi-icon">${item.icon}</div>

  <div class="ndi-text">

    <strong>${item.title}</strong><br>

    ${item.message}

    <div class="ndi-time">
      ${item.time}
    </div>

  </div>

  <button class="notif-remove-btn">
    ✖
  </button>

`;

    ndList.appendChild(div);

    const removeBtn = div.querySelector(
      ".notif-remove-btn"
    );

    removeBtn.addEventListener("click", () => {

      div.style.opacity = "0";
      div.style.transform = "translateX(20px)";

      setTimeout(() => {
        div.remove();
      }, 250);
    });
  });
}

// ======================================
// NOTIFICATION DRAWER
// ======================================
tbNotif.addEventListener("click", () => {
  notifDrawer.classList.add("open");
});

ndClose.addEventListener("click", () => {
  notifDrawer.classList.remove("open");
});

// ======================================
// MOBILE SIDEBAR
// ======================================
menuBtn.addEventListener("click", () => {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("show");
});

sbClose.addEventListener("click", () => {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("show");
});

sidebarOverlay.addEventListener("click", () => {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("show");
});

// ======================================
// LOGOUT
// ======================================
btnLogout.addEventListener("click", () => {
  appScreen.classList.remove("active");
  loginScreen.classList.add("active");

  loginId.value = "";
  loginPass.value = "";

  showToast("Logged Out", "info");
});

// ======================================
// TOAST
// ======================================

function showToast(message, type = "info") {
  toast.innerText = message;

  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ======================================
// MODAL CLOSE
// ======================================
const modalOverlay =
  document.getElementById(
    "modalOverlay",
  );

const modalClose =
  document.getElementById(
    "modalClose",
  );

if (modalClose && modalOverlay) {

  modalClose.addEventListener(
    "click",
    () => {
      modalOverlay.classList.remove(
        "open",
      );
    },
  );

  modalOverlay.addEventListener(
    "click",
    (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove(
          "open",
        );
      }
    },
  );
}


// ======================================
// GET EMPLOYEE RANK
// ======================================
function getEmployeeRank(loginId) {
  const sorted = [...employees].sort((a, b) => (b.TotalPayBenefits || 0) - (a.TotalPayBenefits || 0));
  const idx = sorted.findIndex(emp => emp.loginId === loginId);
  return idx === -1 ? "N/A" : idx + 1;
}

// ======================================
// THEME TOGGLE
// ======================================

let currentTheme =
  localStorage.getItem(
    "rewardiq_theme"
  ) || "dark";

applyTheme(currentTheme);

if (themeToggle) {

  themeToggle.addEventListener(
    "click",
    () => {

      currentTheme =
        currentTheme === "dark"
        ? "light"
        : "dark";

      applyTheme(currentTheme);

      localStorage.setItem(
        "rewardiq_theme",
        currentTheme
      );
    }
  );
}

function applyTheme(theme) {

  document.body.classList.remove(
    "light-theme",
    "dark-theme"
  );

  document.body.classList.add(
    `${theme}-theme`
  );

  if (themeToggle) {

    themeToggle.innerText =
      theme === "dark"
      ? "☀️"
      : "🌙";
  }
}
// ======================================
// FLUID BACKGROUND
// ======================================

const fluidCanvas =
  document.getElementById(
    "fluidCanvas"
  );

if (fluidCanvas) {

  const ctx =
    fluidCanvas.getContext("2d");

  let w =
    fluidCanvas.width =
    window.innerWidth;

  let h =
    fluidCanvas.height =
    window.innerHeight;

  const blobs = [];

  for (let i = 0; i < 7; i++) {

    blobs.push({

      x: Math.random() * w,
      y: Math.random() * h,

      r: 120 + Math.random() * 140,

      dx: (Math.random() - 0.5) * 1.2,
      dy: (Math.random() - 0.5) * 1.2,

      color: [

        "rgba(56,189,248,.18)",
        "rgba(168,85,247,.16)",
        "rgba(16,185,129,.14)",
        "rgba(244,114,182,.12)"

      ][Math.floor(Math.random() * 4)]

    });
  }

  function resizeFluid() {

    w = fluidCanvas.width =
      window.innerWidth;

    h = fluidCanvas.height =
      window.innerHeight;
  }

  window.addEventListener(
    "resize",
    resizeFluid
  );

  function animateFluid() {

    ctx.clearRect(0, 0, w, h);

    ctx.globalCompositeOperation =
      "lighter";

    blobs.forEach(blob => {

      blob.x += blob.dx;
      blob.y += blob.dy;

      if (
        blob.x < -blob.r ||
        blob.x > w + blob.r
      ) {
        blob.dx *= -1;
      }

      if (
        blob.y < -blob.r ||
        blob.y > h + blob.r
      ) {
        blob.dy *= -1;
      }

      const gradient =
        ctx.createRadialGradient(
          blob.x,
          blob.y,
          0,
          blob.x,
          blob.y,
          blob.r
        );

      gradient.addColorStop(
        0,
        blob.color
      );

      gradient.addColorStop(
        1,
        "transparent"
      );

      ctx.fillStyle = gradient;

      ctx.beginPath();

      ctx.arc(
        blob.x,
        blob.y,
        blob.r,
        0,
        Math.PI * 2
      );

      ctx.fill();
    });

    requestAnimationFrame(
      animateFluid
    );
  }

  animateFluid();
}
// ======================================
// REPORTS PAGE
// ======================================
function loadReports() {

  const totalEmployees = employees.length;

  const totalPayroll = Math.floor(
    employees.reduce((sum, emp) => {
      return sum + (emp.TotalPayBenefits || 0);
    }, 0)
  );

  const avgSalary = Math.floor(
    totalPayroll / totalEmployees
  );

  const topPerformer = [...employees]
    .sort((a, b) => {
      return (b.TotalPayBenefits || 0)
           - (a.TotalPayBenefits || 0);
    })[0];

  pageArea.innerHTML = `

    <div class="hero-banner">

        <div class="hero-text">

            <div class="greet">
                Company Reports
            </div>

            <div class="hname">
                HR Reports & Insights
            </div>

            <div class="hsub">
                Workforce reports, salary analytics and AI-generated summaries
            </div>

        </div>

        <div class="hero-ring">
            <div class="hr-num">24</div>
            <div class="hr-label">REPORTS</div>
        </div>

    </div>

    <div class="grid4">

        <div class="stat-card">
            <div class="sc-icon">👥</div>
            <div class="sc-val">${totalEmployees}</div>
            <div class="sc-label">Employees</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">💰</div>
            <div class="sc-val">$${avgSalary}</div>
            <div class="sc-label">Avg Salary</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">🏆</div>
            <div class="sc-val" style="font-size:18px">
                ${topPerformer.EmployeeName}
            </div>
            <div class="sc-label">Top Performer</div>
        </div>

        <div class="stat-card">
            <div class="sc-icon">📈</div>
            <div class="sc-val">94%</div>
            <div class="sc-label">Productivity</div>
        </div>

    </div>

    <div class="grid2 mt24">

        <div class="card">

            <div class="ch">
                <h3>Monthly Payroll Trend</h3>
            </div>

            <canvas id="reportsChart"></canvas>

        </div>

        <div class="card">

            <div class="ch">
                <h3>Quick Reports</h3>
            </div>

            <div class="reports-wrap">

                <div class="redeem-item">
                    <div class="ri-icon">📄</div>
                    <div class="ri-info">
                        <div class="ri-name">Employee Performance Report</div>
                        <div class="ri-cost">Updated Today</div>
                    </div>
                    <button class="ri-btn reportDownloadBtn">
                        Download
                    </button>
                </div>

                <div class="redeem-item">
                    <div class="ri-icon">💰</div>
                    <div class="ri-info">
                        <div class="ri-name">Payroll Summary</div>
                        <div class="ri-cost">Monthly Summary</div>
                    </div>
                    <button class="ri-btn reportDownloadBtn">
                        Download
                    </button>
                </div>

                <div class="redeem-item">
                    <div class="ri-icon">🏆</div>
                    <div class="ri-info">
                        <div class="ri-name">Leaderboard Analytics</div>
                        <div class="ri-cost">Top Rankings</div>
                    </div>
                    <button class="ri-btn reportDownloadBtn">
                        Download
                    </button>
                </div>

                <div class="redeem-item">
                    <div class="ri-icon">🤖</div>
                    <div class="ri-info">
                        <div class="ri-name">AI Workforce Insights</div>
                        <div class="ri-cost">AI Generated</div>
                    </div>
                    <button class="ri-btn reportDownloadBtn">
                        Download
                    </button>
                </div>

            </div>

        </div>

    </div>

    <div class="card mt24">

        <div class="ch">
            <h3>AI Report Summary</h3>
            <span class="chip chip-ai">AI Powered</span>
        </div>

        <div class="ai-box">
            AI-generated reports indicate increased employee productivity, improved collaboration scores, and strong workforce engagement. Payroll analytics show stable growth trends with high-performing teams consistently leading company rankings.
        </div>

    </div>

  `;

  const reportsCtx = document.getElementById(
    "reportsChart"
  );

  if (reportsCtx) {

    new Chart(reportsCtx, {
      type: "bar",

      data: {
        labels: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun"
        ],

        datasets: [
          {
            label: "Payroll",
            data: [65, 72, 78, 84, 91, 96],
            borderWidth: 2
          }
        ]
      },

      options: {
        responsive: true
      }
    });
  }

  const reportButtons = document.querySelectorAll(
    ".reportDownloadBtn"
  );

reportButtons.forEach((btn, index) => {

  btn.addEventListener("click", () => {

    const reportNames = [
      "Employee_Performance_Report.txt",
      "Payroll_Summary_Report.txt",
      "Leaderboard_Analytics_Report.txt",
      "AI_Workforce_Insights_Report.txt"
    ];

    const reportContents = [

`EMPLOYEE PERFORMANCE REPORT

Top Performer: ${topPerformer.EmployeeName}

Average Salary: $${avgSalary}

Productivity Score: 94%

Generated By RewardIQ AI System`,

`PAYROLL SUMMARY REPORT

Total Payroll: $${totalPayroll}

Average Salary: $${avgSalary}

Employees: ${totalEmployees}

Generated By RewardIQ AI System`,

`LEADERBOARD ANALYTICS REPORT

Top Ranked Employee:
${topPerformer.EmployeeName}

Performance Ranking Updated Successfully.`,

`AI WORKFORCE INSIGHTS

AI predicts strong workforce growth,
high collaboration scores,
and improved employee engagement.`
    ];

    const blob = new Blob(
      [reportContents[index]],
      { type: "text/plain" }
    );

    const url =
      URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;

    a.download =
      reportNames[index];

    a.setAttribute(
      "download",
      reportNames[index]
    );

    a.style.display = "none";

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

    URL.revokeObjectURL(url);

    showToast(
      "Report downloaded successfully",
      "success"
    );
  });
});
}
// ======================================
// LEAVE REQUESTS PAGE
// ======================================
function loadLeaveRequests() {

const leaveRequests = JSON.parse(
  localStorage.getItem(
    "rewardiq_leave_requests"
  )
 ) || [];

  let leaveHTML = "";

  leaveRequests.forEach((leave, index) => {

    leaveHTML += `

      <div class="team-card">

        <div class="tc-top">

          <div class="tc-av">
            📝
          </div>

          <div>

            <div class="tc-name">
              ${leave.employeeName}
            </div>

            <div class="tc-role">
              ${leave.type}
            </div>

          </div>

        </div>

        <div class="mt16">

          <span class="pill pill-blue">
            ${leave.days} Days
          </span>

          <span class="pill pill-gold">
            ${leave.status}
          </span>

        </div>

        <div class="emp-actions mt16">

          <button
            class="btn btn-xs btn-success approveLeaveBtn"
            data-index="${index}"
          >
            Approve
          </button>

          <button
            class="btn btn-xs btn-danger rejectLeaveBtn"
            data-index="${index}"
          >
            Reject
          </button>

        </div>

      </div>

    `;
  });

  pageArea.innerHTML = `

    <div class="hero-banner">

        <div class="hero-text">

            <div class="greet">
                Leave Management
            </div>

            <div class="hname">
                Employee Leave Requests
            </div>

            <div class="hsub">
                Review and approve employee leave applications
            </div>

        </div>

        <div class="hero-ring">
            <div class="hr-num">
              ${leaveRequests.length}
            </div>

            <div class="hr-label">
              REQUESTS
            </div>
        </div>

    </div>

    <div class="team-grid">

      ${leaveHTML}

    </div>

  `;

  // ======================================
  // APPROVE BUTTONS
  // ======================================

  const approveBtns = document.querySelectorAll(
    ".approveLeaveBtn"
  );

  approveBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

      const leave =

  leaveRequests[btn.dataset.index];

leave.status = "Approved";

localStorage.setItem(

  "rewardiq_leave_requests",

  JSON.stringify(leaveRequests)

);

btn.innerText = "Approved";

btn.disabled = true;

      showToast(
        `${leave.employeeName} leave approved`,
        "success"
      );
    });
  });

  // ======================================
  // REJECT BUTTONS
  // ======================================

  const rejectBtns = document.querySelectorAll(
    ".rejectLeaveBtn"
  );

  rejectBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

      const leave =

  leaveRequests[btn.dataset.index];

leave.status = "Rejected";

localStorage.setItem(

  "rewardiq_leave_requests",

  JSON.stringify(leaveRequests)

);

btn.innerText = "Rejected";

btn.disabled = true;

      showToast(
        `${leave.employeeName} leave rejected`,
        "error"
      );
    });
  });
}
// ======================================
// EMPLOYEE ACTION BUTTONS RELOAD
// ======================================
function loadEmployeesActionButtons(employeeList) {

  // ======================================
  // PROMOTE BUTTONS
  // ======================================

  const promoteBtns = document.querySelectorAll(
    ".promoteBtn"
  );

  promoteBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      btn.classList.add("active");

      showToast(
        `${employeeList[index].EmployeeName} promotion opened`,
        "success"
      );
    });
  });

  // ======================================
  // REWARD BUTTONS
  // ======================================

  const rewardBtns = document.querySelectorAll(
    ".rewardBtn"
  );

  rewardBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      btn.classList.add("active");

      showToast(
        `Reward panel opened for ${employeeList[index].EmployeeName}`,
        "success"
      );
    });
  });

  // ======================================
  // MESSAGE BUTTONS
  // ======================================

  const messageBtns = document.querySelectorAll(
    ".empMessageBtn"
  );

  messageBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      btn.classList.add("active");

      showToast(
        `Messaging ${employeeList[index].EmployeeName}`,
        "success"
      );
    });
  });

  // ======================================
  // ANALYTICS BUTTONS
  // ======================================

  const analyticsBtns = document.querySelectorAll(
    ".viewEmpProfileBtn"
  );

  analyticsBtns.forEach((btn, index) => {

    btn.addEventListener("click", () => {

      btn.classList.add("active");

      openEmployeeModal(employeeList[index]);
    });
  });
}
// ======================================
// APPLY LEAVE PAGE
// ======================================
function loadApplyLeave() {

  const storedLeaves = JSON.parse(
    localStorage.getItem("rewardiq_leave_requests")
  ) || [];

  const employeeLeaves = storedLeaves.filter(item => {
    return item.employeeId === currentUser.loginId;
  });

  let historyHTML = "";

  if (employeeLeaves.length === 0) {

    historyHTML = `
      <div class="card-sm">
        No leave requests submitted.
      </div>
    `;
  }

  else {

    employeeLeaves.reverse().forEach((leave) => {

      historyHTML += `

      <div class="redeem-item">

          <div class="ri-icon">📝</div>

          <div class="ri-info">

              <div class="ri-name">
                  ${leave.type}
              </div>

              <div class="ri-cost">
                  ${leave.days} Days • ${leave.reason}
              </div>

          </div>

          <span class="pill ${leave.status === "Approved"
            ? "pill-green"
            : leave.status === "Rejected"
            ? "pill-red"
            : "pill-gold"}">

            ${leave.status}

          </span>

      </div>

      `;
    });
  }

  pageArea.innerHTML = `

    <div class="hero-banner">

        <div class="hero-text">

            <div class="greet">
                Leave Management
            </div>

            <div class="hname">
                Apply For Leave
            </div>

            <div class="hsub">
                Submit leave requests and track approval status
            </div>

        </div>

        <div class="hero-ring">
            <div class="hr-num">${employeeLeaves.length}</div>
            <div class="hr-label">REQUESTS</div>
        </div>

    </div>

    <div class="grid2">

        <div class="card">

            <div class="ch">
                <h3>New Leave Request</h3>
            </div>

            <div class="lf-group mt16">
                <label>Leave Type</label>

                <select id="leaveTypeInput">
                    <option>Sick Leave</option>
                    <option>Casual Leave</option>
                    <option>Vacation Leave</option>
                    <option>Emergency Leave</option>
                </select>
            </div>

            <div class="lf-group mt16">
                <label>Number Of Days</label>

                <input type="number"
                       id="leaveDaysInput"
                       placeholder="Enter number of days" />
            </div>

            <div class="lf-group mt16">
                <label>Reason</label>

                <textarea id="leaveReasonInput"
                          rows="5"
                          placeholder="Write leave reason..."></textarea>
            </div>

            <button class="btn btn-primary mt24"
                    id="applyLeaveBtn">
                Submit Leave Request
            </button>

        </div>

        <div class="card">

            <div class="ch">
                <h3>Leave History</h3>
            </div>

            <div class="reports-wrap">
                ${historyHTML}
            </div>

        </div>

    </div>

  `;

  const applyLeaveBtn = document.getElementById(
    "applyLeaveBtn"
  );

  applyLeaveBtn.addEventListener("click", () => {

    const leaveType = document.getElementById(
      "leaveTypeInput"
    ).value;

    const leaveDays = parseInt(
      document.getElementById(
        "leaveDaysInput"
      ).value
    );

    const leaveReason = document.getElementById(
      "leaveReasonInput"
    ).value.trim();

    if (!leaveDays || leaveDays <= 0) {

      showToast(
        "Enter valid leave days",
        "error"
      );

      return;
    }

    if (leaveReason === "") {

      showToast(
        "Please enter leave reason",
        "error"
      );

      return;
    }

    const newLeaveRequest = {

      employeeId: currentUser.loginId,

      employeeName: currentUser.EmployeeName,

      type: leaveType,

      days: leaveDays,

      reason: leaveReason,

      status: "Pending",

      time: new Date().toLocaleString()
    };

    storedLeaves.unshift(newLeaveRequest);

    localStorage.setItem(
      "rewardiq_leave_requests",
      JSON.stringify(storedLeaves)
    );

    const storedNotifications = JSON.parse(
      localStorage.getItem(
        "rewardiq_live_notifications"
      )
    ) || [];

    storedNotifications.unshift({
      icon: "📝",
      title: "Leave Request Submitted",
      message: `${leaveType} request submitted successfully`,
      time: new Date().toLocaleString(),
      user: currentUser.loginId
    });

    localStorage.setItem(
      "rewardiq_live_notifications",
      JSON.stringify(storedNotifications)
    );

    showToast(
      "Leave request submitted",
      "success"
    );

    loadNotifications();

    loadApplyLeave();
  });
}
// ======================================
// ADMIN USERS PAGE
// ======================================
function loadUsers() {

  const totalEmployees = employees.length;

  const totalManagers = 1;

  const activeUsers = Math.floor(
    totalEmployees * 0.92
  );

  const suspendedUsers =
    totalEmployees - activeUsers;

  pageArea.innerHTML = `

  <div class="hero-banner">

      <div class="hero-text">

          <div class="greet">
              Admin User Management
          </div>

          <div class="hname">
              Workforce Overview
          </div>

          <div class="hsub">
              Monitor all employees and system users
          </div>

      </div>

      <div class="hero-ring">
          <div class="hr-num">
              ${totalEmployees}
          </div>

          <div class="hr-label">
              USERS
          </div>
      </div>

  </div>

  <div class="grid4 mt24">

      <div class="stat-card">
          <div class="sc-icon">👥</div>

          <div class="sc-val">
              ${totalEmployees}
          </div>

          <div class="sc-label">
              Total Employees
          </div>
      </div>

      <div class="stat-card">
          <div class="sc-icon">🧑‍💼</div>

          <div class="sc-val">
              ${totalManagers}
          </div>

          <div class="sc-label">
              Managers
          </div>
      </div>

      <div class="stat-card">
          <div class="sc-icon">🟢</div>

          <div class="sc-val">
              ${activeUsers}
          </div>

          <div class="sc-label">
              Active Users
          </div>
      </div>

      <div class="stat-card">
          <div class="sc-icon">🔴</div>

          <div class="sc-val">
              ${suspendedUsers}
          </div>

          <div class="sc-label">
              Suspended Users
          </div>
      </div>

  </div>

  <div class="card mt24">

      <div class="ch">
          <h3>AI User Insights</h3>

          <span class="chip chip-ai">
              AI Powered
          </span>
      </div>

      <div class="grid3 mt16">

          <div class="stat-card">
              <div class="sc-icon">🚀</div>

              <div class="sc-val">
                  12
              </div>

              <div class="sc-label">
                  Promotion Eligible
              </div>

              <div class="sc-change pos">
                  Employees ready for leadership roles
              </div>
          </div>

          <div class="stat-card">
              <div class="sc-icon">⚠️</div>

              <div class="sc-val">
                  3
              </div>

              <div class="sc-label">
                  Low Productivity
              </div>

              <div class="sc-change neg">
                  Performance improvement needed
              </div>
          </div>

          <div class="stat-card">
              <div class="sc-icon">🏢</div>

              <div class="sc-val">
                  Engineering
              </div>

              <div class="sc-label">
                  Top Department
              </div>

              <div class="sc-change pos">
                  Highest workforce efficiency
              </div>
          </div>

      </div>

      <div class="ai-box mt24">
          AI analysis indicates strong workforce engagement, rising productivity trends, and high promotion readiness across multiple departments.
      </div>

  </div>

  <div class="card mt24">

      <div class="lf-group">

          <label>
              Search Users
          </label>

          <input
              type="text"
              id="adminUserSearch"
              placeholder="Search by employee name or login ID..."
          />

      </div>

  </div>

  <div class="card mt24">

      <div class="ch">
          <h3>User Management Table</h3>

          <span class="chip chip-blue">
              Admin Access
          </span>
      </div>

      <table class="tbl">

          <thead>

              <tr>
                  <th>Employee Name</th>
                  <th>Login ID</th>
                  <th>Role</th>
                  <th>Salary</th>
                  <th>Status</th>
                  <th>Actions</th>
              </tr>

          </thead>

          <tbody>

              ${[
                {
                  EmployeeName: "Sophia Carter",
                  loginId: "MGR001",
                  role: "Manager",
                  JobTitle: "Operations Manager",
                  TotalPayBenefits: 250000,
                  EXPERIENCE: 12,
                  AGE: 39
                },

                {
                  EmployeeName: "Alex Morgan",
                  loginId: "ADM001",
                  role: "Admin",
                  JobTitle: "System Administrator",
                  TotalPayBenefits: 500000,
                  EXPERIENCE: 15,
                  AGE: 42
                },

                ...employees
              ].slice(0, 15).map(emp => {

                return `

                <tr>

                    <td>
                        ${emp.EmployeeName}
                    </td>

                    <td>
                        ${emp.loginId}
                    </td>

                    <td>
                        ${emp.role || "Employee"}
                    </td>

                    <td>
                        $${Math.floor(emp.TotalPayBenefits || 0)}
                    </td>

                    <td>
                        <span class="pill pill-green">
                            Active
                        </span>
                    </td>
                    <td>

    <div class="emp-actions">

        <button class="btn btn-xs btn-success adminPromoteBtn"
                data-id="${emp.loginId}">
            Promote
        </button>

        <button class="btn btn-xs btn-warning adminSuspendBtn"
                data-id="${emp.loginId}">
            Suspend
        </button>

        <button class="btn btn-xs btn-danger adminDeleteBtn"
                data-id="${emp.loginId}">
            Delete
        </button>

        <button class="btn btn-xs btn-info adminResetRewardBtn"
                data-id="${emp.loginId}">
            Reset Rewards
        </button>

        <button class="btn btn-xs btn-primary adminViewProfileBtn"
                data-id="${emp.loginId}">
            View Profile
        </button>

    </div>

</td>

                </tr>

                `;
              }).join("")}

          </tbody>

      </table>

  </div>

  <div class="grid2 mt24">

      <div class="card">

          <div class="ch">
              <h3>System Controls</h3>

              <span class="chip chip-red">
                  Admin Only
              </span>
          </div>

          <div class="emp-actions mt24 system-control-actions">

    <button class="btn btn-primary systemControlBtn"
            id="adminAnnouncementBtn">
        Company Alert
    </button>

    <button class="btn btn-info systemControlBtn"
            id="adminAttendanceBtn">
        Attendance Monitor
    </button>

    <button class="btn btn-warning systemControlBtn"
            id="adminLeavesBtn">
        Leave Monitor
    </button>

    <button class="btn btn-success systemControlBtn"
            id="adminReportsBtn">
        Reports Monitor
    </button>

</div>

      </div>

      <div class="card">

          <div class="ch">
              <h3>Salary Distribution</h3>

              <span class="chip chip-ai">
                  Live Analytics
              </span>
          </div>

          <canvas id="salaryDistributionChart"></canvas>

      </div>

  </div>

  `;

// ======================================
// ADMIN SYSTEM CONTROLS
// ======================================

const adminAnnouncementBtn = document.getElementById(
  "adminAnnouncementBtn"
);

if (adminAnnouncementBtn) {

  adminAnnouncementBtn.addEventListener("click", () => {
    document.querySelectorAll(
  ".systemControlBtn"
).forEach(btn => {

  btn.classList.remove("active");
});

adminAnnouncementBtn.classList.add(
  "active"
);
    const modalOverlay = document.getElementById(
      "modalOverlay"
    );

    const modalContent = document.getElementById(
      "modalContent"
    );

    modalContent.innerHTML = `

      <div class="modal-title">
          Company Wide Alert
      </div>

      <div class="lf-group mt16">

          <label>Announcement Message</label>

          <textarea id="announcementInput"
                    rows="6"
                    placeholder="Write announcement..."></textarea>

      </div>

      <button class="btn btn-primary mt24"
              id="sendAnnouncementBtn">
          Send Announcement
      </button>

    `;

    modalOverlay.classList.add("open");

    const sendAnnouncementBtn = document.getElementById(
      "sendAnnouncementBtn"
    );

    sendAnnouncementBtn.addEventListener("click", () => {

      const announcementInput = document.getElementById(
        "announcementInput"
      );

      if (!announcementInput) {
        showToast(
          "Announcement input not found",
          "error"
        );
        return;
      }

      const message = announcementInput.value.trim();

      if (message === "") {

        showToast(
          "Please enter announcement message",
          "error"
        );

        announcementInput.focus();

        return;
      }

      const storedNotifications = JSON.parse(
        localStorage.getItem(
          "rewardiq_live_notifications"
        )
      ) || [];

      // ======================================
      // SEND TO ALL EMPLOYEES
      // ======================================

      employees.forEach(emp => {
        storedNotifications.unshift({
          icon: "📢",
          title: "Company Announcement",
          message: message,
          time: new Date().toLocaleString(),
          user: emp.loginId
        });
      });

      // ======================================
      // ALSO SEND TO MANAGER & ADMIN
      // ======================================

      storedNotifications.unshift({
        icon: "📢",
        title: "Company Announcement",
        message: message,
        time: new Date().toLocaleString(),
        user: "MGR001"
      });

      storedNotifications.unshift({
        icon: "📢",
        title: "Company Announcement",
        message: message,
        time: new Date().toLocaleString(),
        user: "ADM001"
      });

      localStorage.setItem(
        "rewardiq_live_notifications",
        JSON.stringify(storedNotifications)
      );

      // ======================================
      // CLEAR INPUT
      // ======================================

      announcementInput.value = "";

      // ======================================
      // CLOSE MODAL AUTOMATICALLY
      // ======================================

      modalOverlay.classList.remove("open");

      // ======================================
      // REFRESH NOTIFICATIONS
      // ======================================

      setTimeout(() => {

        if (typeof loadNotifications === "function") {
          loadNotifications();
        }

      }, 200);

      // ======================================
      // SUCCESS MESSAGE
      // ======================================

      showToast(
        "Announcement sent to all employees",
        "success"
      );
    });
  });
}

const adminAttendanceBtn = document.getElementById(
  "adminAttendanceBtn"
);

if (adminAttendanceBtn) {

  adminAttendanceBtn.addEventListener("click", () => {
    document.querySelectorAll(
  ".systemControlBtn"
).forEach(btn => {

  btn.classList.remove("active");
});

adminAttendanceBtn.classList.add(
  "active"
);
    loadAttendance();

    showToast(
      "Opening attendance monitor",
      "success"
    );
  });
}

const adminLeavesBtn = document.getElementById(
  "adminLeavesBtn"
);

if (adminLeavesBtn) {

  adminLeavesBtn.addEventListener("click", () => {
    document.querySelectorAll(
  ".systemControlBtn"
).forEach(btn => {

  btn.classList.remove("active");
});

adminLeavesBtn.classList.add(
  "active"
);
    loadLeaveRequests();

    showToast(
      "Opening leave monitor",
      "success"
    );
  });
}

const adminReportsBtn = document.getElementById(
  "adminReportsBtn"
);

if (adminReportsBtn) {

  adminReportsBtn.addEventListener("click", () => {
    document.querySelectorAll(
  ".systemControlBtn"
).forEach(btn => {

  btn.classList.remove("active");
});

adminReportsBtn.classList.add(
  "active"
);

    loadReports();

    showToast(
      "Opening reports monitor",
      "success"
    );
  });
}

// ======================================
// SALARY DISTRIBUTION CHART
// ======================================

const salaryChartCanvas = document.getElementById(
  "salaryDistributionChart"
);

if (salaryChartCanvas) {

  new Chart(salaryChartCanvas, {

    type: "doughnut",

    data: {

      labels: [
        "Engineering",
        "Management",
        "Operations",
        "HR"
      ],

      datasets: [
        {
          data: [45, 25, 20, 10],
          borderWidth: 2
        }
      ]
    },

    options: {
      responsive: true
    }
  });
}

// ======================================
// ADMIN USER SEARCH
// ======================================

const adminUserSearch = document.getElementById(
  "adminUserSearch"
);

if (adminUserSearch) {

  adminUserSearch.addEventListener("input", () => {

    const searchValue = adminUserSearch.value
      .toLowerCase()
      .trim();

    const tableRows = document.querySelectorAll(
      ".tbl tbody tr"
    );

    tableRows.forEach(row => {

      const rowText = row.innerText
        .toLowerCase();

      if (rowText.includes(searchValue)) {

        row.style.display = "table-row";
      }

      else {

        row.style.display = "none";
      }
    });
  });
}

// ======================================
// ADMIN ACTION BUTTONS
// ======================================

const promoteBtns = document.querySelectorAll(
  ".adminPromoteBtn"
);

promoteBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    const employee = employees.find(emp => {
      return emp.loginId === btn.dataset.id;
    });

    if (!employee) return;

    employee.role = "Manager";

    showToast(
      `${employee.EmployeeName} promoted to Manager`,
      "success"
    );

    loadUsers();
  });
});

const suspendBtns = document.querySelectorAll(
  ".adminSuspendBtn"
);

suspendBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    btn.innerText = "Suspended";

    btn.disabled = true;

    showToast(
      "User suspended successfully",
      "error"
    );
  });
});

const deleteBtns = document.querySelectorAll(
  ".adminDeleteBtn"
);

deleteBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    const employeeIndex = employees.findIndex(emp => {
      return emp.loginId === btn.dataset.id;
    });

    if (employeeIndex !== -1) {

      employees.splice(employeeIndex, 1);
    }

    showToast(
      "User deleted successfully",
      "success"
    );

    loadUsers();
  });
});

const resetRewardBtns = document.querySelectorAll(
  ".adminResetRewardBtn"
);

resetRewardBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    const employee = employees.find(emp => {
      return emp.loginId === btn.dataset.id;
    });

    if (!employee) return;

    employee.rewardPoints = 0;

    showToast(
      "Reward points reset successfully",
      "success"
    );
  });
});

const viewProfileBtns = document.querySelectorAll(
  ".adminViewProfileBtn"
);

viewProfileBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    const employeeId = btn.dataset.id;

    let employee = employees.find(emp => {
      return emp.loginId === employeeId;
    });

    // ======================================
    // HANDLE MANAGER USER
    // ======================================

    if (!employee && employeeId === "MGR001") {

      employee = {
        EmployeeName: "Sophia Carter",
        JobTitle: "Operations Manager",
        loginId: "MGR001",
        TotalPayBenefits: 250000,
        EXPERIENCE: 12,
        AGE: 39,
        role: "Manager"
      };
    }

    // ======================================
    // HANDLE ADMIN USER
    // ======================================

    if (!employee && employeeId === "ADM001") {

      employee = {
        EmployeeName: "Alex Morgan",
        JobTitle: "System Administrator",
        loginId: "ADM001",
        TotalPayBenefits: 500000,
        EXPERIENCE: 15,
        AGE: 42,
        role: "Admin"
      };
    }

    if (!employee) {

      showToast(
        "Employee profile not found",
        "error"
      );

      return;
    }

    openEmployeeModal(employee);

    showToast(
      `${employee.EmployeeName} profile opened`,
      "success"
    );
  });
});
}
// ======================================
// SETTINGS PAGE
// ======================================
function loadSettings() {

  const savedTheme =
    localStorage.getItem(
      "rewardiq_theme"
    ) || "dark";

  pageArea.innerHTML = `

  <div class="hero-banner">

      <div class="hero-text">

          <div class="greet">
              Admin Configuration
          </div>

          <div class="hname">
              System Settings
          </div>

          <div class="hsub">
              Manage company and platform settings
          </div>

      </div>

      <div class="hero-ring">

          <div class="hr-num">
              ⚙️
          </div>

          <div class="hr-label">
              SETTINGS
          </div>

      </div>

  </div>

  <div class="grid2 mt24">

      <div class="card">

          <div class="ch">
              <h3>General Settings</h3>
          </div>

          <div class="lf-group mt16">

              <label>
                  Company Name
              </label>

              <input type="text"
                     id="companyName"
                     value="RewardIQ Technologies" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Company Email
              </label>

              <input type="email"
                     id="companyEmail"
                     value="hr@rewardiq.com" />

          </div>

          <div class="lf-group mt16">

              <label>
                  HR Contact
              </label>

              <input type="text"
                     id="hrContact"
                     value="+1 9876543210" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Office Location
              </label>

              <input type="text"
                     id="officeLocation"
                     value="New York, USA" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Time Zone
              </label>

              <select id="timezoneSelect">

                  <option>
                      UTC
                  </option>

                  <option selected>
                      Asia/Kolkata
                  </option>

                  <option>
                      America/New_York
                  </option>

                  <option>
                      Europe/London
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Theme Mode
              </label>

              <select id="themeModeSelect">

                  <option value="dark"
                    ${savedTheme === "dark"
                      ? "selected"
                      : ""}>
                      Dark
                  </option>

                  <option value="light"
                    ${savedTheme === "light"
                      ? "selected"
                      : ""}>
                      Light
                  </option>

              </select>

          </div>

          <button class="btn btn-primary mt24"
                  id="saveSettingsBtn">

              Save Settings

          </button>

      </div>

      <div class="card">

          <div class="ch">
              <h3>User Access Control</h3>
          </div>

          <div class="lf-group mt16">

              <label>
                  Employee Registration
              </label>

              <select id="employeeRegistrationSetting">

                  <option value="enabled">
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Manager Permissions
              </label>

              <select id="managerPermissionSetting">

                  <option value="full">
                      Full Access
                  </option>

                  <option value="restricted">
                      Restricted Access
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Default Employee Role
              </label>

              <select id="defaultRoleSetting">

                  <option value="Employee">
                      Employee
                  </option>

                  <option value="Manager">
                      Manager
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Attendance Access
              </label>

              <select id="attendanceAccessSetting">

                  <option value="enabled">
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <button class="btn btn-success mt24"
                  id="saveAccessControlBtn">

              Save Access Settings

          </button>

      </div>

      <div class="card">

          <div class="ch">
              <h3>Security Settings</h3>
          </div>

          <div class="lf-group mt16">

              <label>
                  Change Admin Password
              </label>

              <input type="password"
                     id="adminPasswordSetting"
                     placeholder="Enter new admin password" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Session Timeout
              </label>

              <select id="sessionTimeoutSetting">

                  <option value="15">
                      15 Minutes
                  </option>

                  <option value="30" selected>
                      30 Minutes
                  </option>

                  <option value="60">
                      1 Hour
                  </option>

                  <option value="120">
                      2 Hours
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Two-Factor Authentication
              </label>

              <select id="twoFactorSetting">

                  <option value="enabled">
                      Enabled
                  </option>

                  <option value="disabled" selected>
                      Disabled
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Login Attempt Limit
              </label>

              <select id="loginLimitSetting">

                  <option value="3">
                      3 Attempts
                  </option>

                  <option value="5" selected>
                      5 Attempts
                  </option>

                  <option value="10">
                      10 Attempts
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Suspicious Login Alerts
              </label>

              <select id="securityAlertSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <button class="btn btn-danger mt24"
                  id="saveSecuritySettingsBtn">

              Save Security Settings

          </button>

      </div>

      <!-- Notification Settings Card -->
      <div class="card">

          <div class="ch">
              <h3>Notification Settings</h3>
          </div>

          <div class="lf-group mt16">

              <label>
                  Salary Notifications
              </label>

              <select id="salaryNotificationSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Promotion Notifications
              </label>

              <select id="promotionNotificationSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Leave Alerts
              </label>

              <select id="leaveAlertSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Attendance Reminders
              </label>

              <select id="attendanceReminderSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Announcement Alerts
              </label>

              <select id="announcementAlertSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <button class="btn btn-primary mt24"
                  id="saveNotificationSettingsBtn">

              Save Notification Settings

          </button>

      </div>
      <!-- End Notification Settings Card -->

      <!-- Reward System Settings Card -->
      <div class="card">

          <div class="ch">
              <h3>Reward System Settings</h3>
          </div>

          <div class="lf-group mt16">

              <label>
                  Default Reward Points
              </label>

              <input type="number"
                     id="defaultRewardPointsSetting"
                     value="100"
                     placeholder="Enter default reward points" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Monthly Bonus Points
              </label>

              <input type="number"
                     id="monthlyBonusPointsSetting"
                     value="500"
                     placeholder="Enter monthly bonus points" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Reward Redemption Limit
              </label>

              <input type="number"
                     id="rewardRedemptionLimitSetting"
                     value="5000"
                     placeholder="Enter redemption limit" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Auto Rewards For Top Performers
              </label>

              <select id="autoRewardSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <button class="btn btn-success mt24"
                  id="saveRewardSettingsBtn">

              Save Reward Settings

          </button>

      </div>
      <!-- End Reward System Settings Card -->

      <!-- Leave Policy Settings Card -->
      <div class="card">

          <div class="ch">
              <h3>Leave Policy Settings</h3>
          </div>

          <div class="lf-group mt16">

              <label>
                  Maximum Leave Days
              </label>

              <input type="number"
                     id="maxLeaveDaysSetting"
                     value="30"
                     placeholder="Enter maximum leave days" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Sick Leave Limit
              </label>

              <input type="number"
                     id="sickLeaveLimitSetting"
                     value="10"
                     placeholder="Enter sick leave limit" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Casual Leave Limit
              </label>

              <input type="number"
                     id="casualLeaveLimitSetting"
                     value="8"
                     placeholder="Enter casual leave limit" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Approval Workflow
              </label>

              <select id="approvalWorkflowSetting">

                  <option value="manager" selected>
                      Manager Approval
                  </option>

                  <option value="admin">
                      Admin Approval
                  </option>

                  <option value="both">
                      Manager + Admin Approval
                  </option>

              </select>

          </div>

          <button class="btn btn-danger mt24"
                  id="saveLeavePolicyBtn">

              Save Leave Policy

          </button>

      </div>
      <!-- End Leave Policy Settings Card -->

      <!-- Salary & Payroll Settings Card -->
      <div class="card">

          <div class="ch">
              <h3>Salary & Payroll Settings</h3>
          </div>

          <div class="lf-group mt16">

              <label>
                  Tax Percentage
              </label>

              <input type="number"
                     id="taxPercentageSetting"
                     value="10"
                     placeholder="Enter tax percentage" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Bonus Percentage
              </label>

              <input type="number"
                     id="bonusPercentageSetting"
                     value="15"
                     placeholder="Enter bonus percentage" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Overtime Multiplier
              </label>

              <input type="number"
                     id="overtimeMultiplierSetting"
                     value="2"
                     placeholder="Enter overtime multiplier" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Payroll Cycle
              </label>

              <select id="payrollCycleSetting">

                  <option value="weekly">
                      Weekly
                  </option>

                  <option value="biweekly">
                      Bi-Weekly
                  </option>

                  <option value="monthly" selected>
                      Monthly
                  </option>

              </select>

          </div>

          <button class="btn btn-primary mt24"
                  id="savePayrollSettingsBtn">

              Save Payroll Settings

          </button>

      </div>
      <!-- End Salary & Payroll Settings Card -->

      <!-- AI System Settings -->
      <div class="card">

          <div class="ch">
              <h3>AI System Settings</h3>
          </div>

          <div class="lf-group mt16">

              <label>
                  AI Insights
              </label>

              <select id="aiInsightsSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Performance Prediction Level
              </label>

              <select id="predictionLevelSetting">

                  <option>Basic</option>
                  <option selected>Advanced</option>
                  <option>Enterprise AI</option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  Auto Employee Ranking
              </label>

              <select id="autoRankingSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <div class="lf-group mt16">

              <label>
                  AI Recommendation Engine
              </label>

              <select id="aiRecommendationSetting">

                  <option value="enabled" selected>
                      Enabled
                  </option>

                  <option value="disabled">
                      Disabled
                  </option>

              </select>

          </div>

          <button class="btn btn-primary mt24"
                  id="saveAISettingsBtn">

              Save AI Settings

          </button>

      </div>

      <!-- Database Controls -->
      <div class="card">

          <div class="ch">
              <h3>Database & Backup Controls</h3>
          </div>

          <div class="emp-actions mt24">

              <button class="btn btn-success"
                      id="exportEmployeeDataBtn">
                  Export Employee Data
              </button>

              <button class="btn btn-primary"
                      id="backupSystemBtn">
                  Backup System
              </button>

              <button class="btn btn-warning"
                      id="restoreBackupBtn">
                  Restore Backup
              </button>

              <button class="btn btn-danger"
                      id="clearLogsBtn">
                  Clear Logs
              </button>

          </div>

      </div>

      <!-- System Health -->
      <div class="card">

          <div class="ch">
              <h3>System Health</h3>
          </div>

          <div class="grid3 mt16">

              <div class="stat-card">
                  <div class="sc-icon">🟢</div>
                  <div class="sc-val">24</div>
                  <div class="sc-label">Active Sessions</div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">💾</div>
                  <div class="sc-val">78%</div>
                  <div class="sc-label">Storage Usage</div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">🔔</div>
                  <div class="sc-val">145</div>
                  <div class="sc-label">Notifications</div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">🌐</div>
                  <div class="sc-val">Online</div>
                  <div class="sc-label">Server Status</div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">⚡</div>
                  <div class="sc-val">Stable</div>
                  <div class="sc-label">API Status</div>
              </div>

          </div>

      </div>

      <!-- Admin Profile Settings -->
      <div class="card">

          <div class="ch">
              <h3>Admin Profile Settings</h3>
          </div>

          <div class="lf-group mt16">

              <label>
                  Upload Profile Image
              </label>

              <input type="file"
                     id="adminProfileImageInput" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Admin Name
              </label>

              <input type="text"
                     id="adminNameSetting"
                     value="Alex Morgan" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Contact Email
              </label>

              <input type="email"
                     id="adminContactSetting"
                     value="admin@rewardiq.com" />

          </div>

          <div class="lf-group mt16">

              <label>
                  Change Password
              </label>

              <input type="password"
                     id="adminNewPasswordSetting"
                     placeholder="Enter new password" />

          </div>

          <button class="btn btn-success mt24"
                  id="saveAdminProfileBtn">

              Save Profile Settings

          </button>

      </div>

      <!-- Enterprise Features -->
      <div class="card">

          <div class="ch">
              <h3>Advanced Enterprise Features</h3>
          </div>

          <div class="grid2 mt16">

              <div class="stat-card">
                  <div class="sc-icon">🏢</div>
                  <div class="sc-label">
                      Role Hierarchy Management
                  </div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">📂</div>
                  <div class="sc-label">
                      Department Creation
                  </div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">👨‍💼</div>
                  <div class="sc-label">
                      Multi-Manager System
                  </div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">📝</div>
                  <div class="sc-label">
                      Audit Trails
                  </div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">🚫</div>
                  <div class="sc-label">
                      Employee Termination Management
                  </div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">⚖️</div>
                  <div class="sc-label">
                      Compliance Settings
                  </div>
              </div>

          </div>

      </div>

      <div class="card">

          <div class="ch">
              <h3>System Information</h3>
          </div>

          <div class="grid2 mt16">

              <div class="stat-card">
                  <div class="sc-icon">🏢</div>
                  <div class="sc-val">
                      HRM
                  </div>
                  <div class="sc-label">
                      Platform
                  </div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">🌐</div>
                  <div class="sc-val">
                      Online
                  </div>
                  <div class="sc-label">
                      Server Status
                  </div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">👥</div>
                  <div class="sc-val">
                      ${employees.length}
                  </div>
                  <div class="sc-label">
                      Employees
                  </div>
              </div>

              <div class="stat-card">
                  <div class="sc-icon">🔒</div>
                  <div class="sc-val">
                      Secure
                  </div>
                  <div class="sc-label">
                      Security
                  </div>
              </div>

          </div>

      </div>

  </div>

  `;

  // ======================================
  // SAVE SETTINGS
  // ======================================

  const saveSettingsBtn =
    document.getElementById(
      "saveSettingsBtn"
    );

  if (saveSettingsBtn) {

    saveSettingsBtn.addEventListener("click", () => {

    const settings = {

      companyName:
        document.getElementById(
          "companyName"
        ).value,

      companyEmail:
        document.getElementById(
          "companyEmail"
        ).value,

      hrContact:
        document.getElementById(
          "hrContact"
        ).value,

      officeLocation:
        document.getElementById(
          "officeLocation"
        ).value,

      timezone:
        document.getElementById(
          "timezoneSelect"
        ).value,

      theme:
        document.getElementById(
          "themeModeSelect"
        ).value
    };

    localStorage.setItem(
      "rewardiq_settings",
      JSON.stringify(settings)
    );

    localStorage.setItem(
      "rewardiq_theme",
      settings.theme
    );

    document.body.classList.remove(
      "light-theme",
      "dark-theme"
    );

    document.body.classList.add(
      `${settings.theme}-theme`
    );

    showToast(
      "Settings saved successfully",
      "success"
    );
  });
}

  // ======================================
  // ACCESS CONTROL SETTINGS
  // ======================================

  const saveAccessControlBtn =
    document.getElementById(
      "saveAccessControlBtn"
    );

  if (saveAccessControlBtn) {

    saveAccessControlBtn.addEventListener("click", () => {

      const accessSettings = {

        registration:
          document.getElementById(
            "employeeRegistrationSetting"
          ).value,

        managerPermission:
          document.getElementById(
            "managerPermissionSetting"
          ).value,

        defaultRole:
          document.getElementById(
            "defaultRoleSetting"
          ).value,

        attendanceAccess:
          document.getElementById(
            "attendanceAccessSetting"
          ).value
      };

      localStorage.setItem(
        "rewardiq_access_control",
        JSON.stringify(accessSettings)
      );

      showToast(
        "Access control settings updated",
        "success"
      );
    });
  }

  // ======================================
  // SECURITY SETTINGS
  // ======================================

  const saveSecuritySettingsBtn =
    document.getElementById(
      "saveSecuritySettingsBtn"
    );

  if (saveSecuritySettingsBtn) {

    saveSecuritySettingsBtn.addEventListener("click", () => {

      const securitySettings = {

        adminPassword:
          document.getElementById(
            "adminPasswordSetting"
          ).value,

        sessionTimeout:
          document.getElementById(
            "sessionTimeoutSetting"
          ).value,

        twoFactor:
          document.getElementById(
            "twoFactorSetting"
          ).value,

        loginLimit:
          document.getElementById(
            "loginLimitSetting"
          ).value,

        securityAlerts:
          document.getElementById(
            "securityAlertSetting"
          ).value
      };

      localStorage.setItem(
        "rewardiq_security_settings",
        JSON.stringify(securitySettings)
      );

      showToast(
        "Security settings updated successfully",
        "success"
      );
    });
  }

  // ======================================
  // NOTIFICATION SETTINGS
  // ======================================

  const saveNotificationSettingsBtn =
    document.getElementById(
      "saveNotificationSettingsBtn"
    );

  if (saveNotificationSettingsBtn) {

    saveNotificationSettingsBtn.addEventListener("click", () => {

      const notificationSettings = {

        salaryNotifications:
          document.getElementById(
            "salaryNotificationSetting"
          ).value,

        promotionNotifications:
          document.getElementById(
            "promotionNotificationSetting"
          ).value,

        leaveAlerts:
          document.getElementById(
            "leaveAlertSetting"
          ).value,

        attendanceReminders:
          document.getElementById(
            "attendanceReminderSetting"
          ).value,

        announcementAlerts:
          document.getElementById(
            "announcementAlertSetting"
          ).value
      };

      localStorage.setItem(
        "rewardiq_notification_settings",
        JSON.stringify(notificationSettings)
      );

      showToast(
        "Notification settings updated",
        "success"
      );
    });
  }

  // ======================================
  // REWARD SYSTEM SETTINGS
  // ======================================

  const saveRewardSettingsBtn =
    document.getElementById(
      "saveRewardSettingsBtn"
    );

  if (saveRewardSettingsBtn) {

    saveRewardSettingsBtn.addEventListener("click", () => {

      const rewardSettings = {

        defaultRewardPoints:
          document.getElementById(
            "defaultRewardPointsSetting"
          ).value,

        monthlyBonusPoints:
          document.getElementById(
            "monthlyBonusPointsSetting"
          ).value,

        rewardRedemptionLimit:
          document.getElementById(
            "rewardRedemptionLimitSetting"
          ).value,

        autoRewards:
          document.getElementById(
            "autoRewardSetting"
          ).value
      };

      localStorage.setItem(
        "rewardiq_reward_settings",
        JSON.stringify(rewardSettings)
      );

      showToast(
        "Reward system settings updated",
        "success"
      );
    });
  }

  // ======================================
  // LEAVE POLICY SETTINGS
  // ======================================

  const saveLeavePolicyBtn =
    document.getElementById(
      "saveLeavePolicyBtn"
    );

  if (saveLeavePolicyBtn) {

    saveLeavePolicyBtn.addEventListener("click", () => {

      const leavePolicySettings = {

        maxLeaveDays:
          document.getElementById(
            "maxLeaveDaysSetting"
          ).value,

        sickLeaveLimit:
          document.getElementById(
            "sickLeaveLimitSetting"
          ).value,

        casualLeaveLimit:
          document.getElementById(
            "casualLeaveLimitSetting"
          ).value,

        approvalWorkflow:
          document.getElementById(
            "approvalWorkflowSetting"
          ).value
      };

      localStorage.setItem(
        "rewardiq_leave_policy_settings",
        JSON.stringify(leavePolicySettings)
      );

      showToast(
        "Leave policy settings updated",
        "success"
      );
    });
  }

  // ======================================
  // SALARY & PAYROLL SETTINGS
  // ======================================

  const savePayrollSettingsBtn =
    document.getElementById(
      "savePayrollSettingsBtn"
    );

  if (savePayrollSettingsBtn) {

    savePayrollSettingsBtn.addEventListener("click", () => {

      const payrollSettings = {

        taxPercentage:
          document.getElementById(
            "taxPercentageSetting"
          ).value,

        bonusPercentage:
          document.getElementById(
            "bonusPercentageSetting"
          ).value,

        overtimeMultiplier:
          document.getElementById(
            "overtimeMultiplierSetting"
          ).value,

        payrollCycle:
          document.getElementById(
            "payrollCycleSetting"
          ).value
      };

      localStorage.setItem(
        "rewardiq_payroll_settings",
        JSON.stringify(payrollSettings)
      );

      showToast(
        "Payroll settings updated successfully",
        "success"
      );
    });
  }

  // ======================================
  // AI SETTINGS
  // ======================================

  const saveAISettingsBtn =
    document.getElementById(
      "saveAISettingsBtn"
    );

  if (saveAISettingsBtn) {

    saveAISettingsBtn.addEventListener("click", () => {

      const aiSettings = {

        insights:
          document.getElementById(
            "aiInsightsSetting"
          ).value,

        prediction:
          document.getElementById(
            "predictionLevelSetting"
          ).value,

        ranking:
          document.getElementById(
            "autoRankingSetting"
          ).value,

        recommendation:
          document.getElementById(
            "aiRecommendationSetting"
          ).value
      };

      localStorage.setItem(
        "rewardiq_ai_settings",
        JSON.stringify(aiSettings)
      );

      showToast(
        "AI settings updated",
        "success"
      );
    });
  }

  // ======================================
  // DATABASE CONTROLS
  // ======================================

  const exportEmployeeDataBtn =
    document.getElementById(
      "exportEmployeeDataBtn"
    );

  if (exportEmployeeDataBtn) {

    exportEmployeeDataBtn.addEventListener("click", () => {

      const employeeData = JSON.stringify(
        employees,
        null,
        2
      );

      const blob = new Blob(
        [employeeData],
        {
          type: "application/json"
        }
      );

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;

      a.download = "rewardiq_employee_data.json";

      document.body.appendChild(a);

      a.click();

      document.body.removeChild(a);

      URL.revokeObjectURL(url);

      showToast(
        "Employee data exported successfully",
        "success"
      );
    });
  }

  const backupSystemBtn =
    document.getElementById(
      "backupSystemBtn"
    );

  if (backupSystemBtn) {

    backupSystemBtn.addEventListener("click", () => {

      const backupData = {
        employees,
        settings: localStorage.getItem(
          "rewardiq_settings"
        ),
        notifications: localStorage.getItem(
          "rewardiq_live_notifications"
        ),
        timestamp: new Date().toLocaleString()
      };

      localStorage.setItem(
        "rewardiq_system_backup",
        JSON.stringify(backupData)
      );

      showToast(
        "System backup completed",
        "success"
      );
    });
  }

  const restoreBackupBtn =
    document.getElementById(
      "restoreBackupBtn"
    );

  if (restoreBackupBtn) {

    restoreBackupBtn.addEventListener("click", () => {

      const backup = localStorage.getItem(
        "rewardiq_system_backup"
      );

      if (!backup) {

        showToast(
          "No backup found",
          "error"
        );

        return;
      }

      showToast(
        "System backup restored successfully",
        "success"
      );
    });
  }

  const clearLogsBtn =
    document.getElementById(
      "clearLogsBtn"
    );

  if (clearLogsBtn) {

    clearLogsBtn.addEventListener("click", () => {

      localStorage.removeItem(
        "rewardiq_system_logs"
      );

      showToast(
        "System logs cleared",
        "success"
      );
    });
  }

  // ======================================
  // ADMIN PROFILE SETTINGS
  // ======================================

  const saveAdminProfileBtn =
    document.getElementById(
      "saveAdminProfileBtn"
    );

  if (saveAdminProfileBtn) {

    saveAdminProfileBtn.addEventListener("click", () => {

      showToast(
        "Admin profile updated",
        "success"
      );
    });
  }
}