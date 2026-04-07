// admin-dashboard.js
// Simple dashboard to display saved inspection reports stored in localStorage.

document.addEventListener('DOMContentLoaded', () => {
  const tableBody = document.querySelector('#reportsTable tbody');
  const noReportsMessage = document.getElementById('noReportsMessage');
  const reports = loadReports();

  if (!reports.length) {
    noReportsMessage.classList.remove('hidden');
    return;
  }
  noReportsMessage.classList.add('hidden');

  reports.forEach((report, index) => {
    const row = document.createElement('tr');
    // Date
    const dateCell = document.createElement('td');
    dateCell.textContent = report.fields.report_date || report.createdAt.split('T')[0];
    row.appendChild(dateCell);
    // Template name
    const templateCell = document.createElement('td');
    templateCell.textContent = report.templateName || report.template;
    row.appendChild(templateCell);
    // Inspector
    const inspectorCell = document.createElement('td');
    inspectorCell.textContent = report.fields.inspector_name || '';
    row.appendChild(inspectorCell);
    // Status
    const statusCell = document.createElement('td');
    statusCell.textContent = report.status || 'Draft';
    row.appendChild(statusCell);
    // Actions
    const actionsCell = document.createElement('td');
    const viewBtn = document.createElement('button');
    viewBtn.textContent = 'View';
    viewBtn.dataset.index = index.toString();
    viewBtn.addEventListener('click', () => {
      viewReport(reports[index]);
    });
    actionsCell.appendChild(viewBtn);
    row.appendChild(actionsCell);

    tableBody.appendChild(row);
  });
});

// Load reports from localStorage
function loadReports() {
  try {
    const data = localStorage.getItem('inspection_reports');
    return data ? JSON.parse(data) : [];
  } catch (err) {
    return [];
  }
}

// Display report details in a simple modal or alert
function viewReport(report) {
  const reportStr = JSON.stringify(report, null, 2);
  // For now, we simply show an alert with the report contents.
  alert(reportStr);
}