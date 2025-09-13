import React, { useState } from 'react';
import './Reports.css';

// Sample student data
const studentsData = [
  {
    id: 1,
    name: 'Alice Johnson',
    course: 'Mathematics',
    feesPending: 500,
    lastPaymentDate: '2025-05-15',
    paymentDueDate: '2025-06-01',
  },
  {
    id: 2,
    name: 'Bob Smith',
    course: 'Science',
    feesPending: 0,
    lastPaymentDate: '2025-06-05',
    paymentDueDate: '2025-06-01',
  },
  {
    id: 3,
    name: 'Carol Williams',
    course: 'English',
    feesPending: 300,
    lastPaymentDate: '2025-04-20',
    paymentDueDate: '2025-05-15',
  },
];

function FeesPendingReport() {
  const [filterStatus, setFilterStatus] = useState('all');
  const today = new Date();

  const filteredStudents = studentsData.filter(function (student) {
    var dueDate = new Date(student.paymentDueDate);
    var isOverdue = dueDate < today && student.feesPending > 0;

    if (filterStatus === 'overdue') return isOverdue;
    if (filterStatus === 'not-overdue') return !isOverdue;
    return true;
  });

  return React.createElement(
    'div',
    { className: 'fees-report-container' },
    React.createElement('h2', null, 'Fees Pending Students Report'),

    // Filter Section
    React.createElement(
      'div',
      { className: 'filter-section' },
      React.createElement(
        'label',
        { htmlFor: 'filter-select', className: 'filter-label' },
        'Filter by Payment Status:\u00A0'
      ),
      React.createElement(
        'select',
        {
          id: 'filter-select',
          className: 'filter-select',
          value: filterStatus,
          onChange: function (e) {
            setFilterStatus(e.target.value);
          },
        },
        React.createElement('option', { value: 'all' }, 'All Students'),
        React.createElement('option', { value: 'overdue' }, 'Overdue Only'),
        React.createElement('option', { value: 'not-overdue' }, 'Not Overdue')
      )
    ),

    // Table
    React.createElement(
      'table',
      { className: 'fees-table', 'aria-label': 'Fees Pending Students Table' },
      React.createElement(
        'thead',
        null,
        React.createElement(
          'tr',
          null,
          React.createElement('th', null, 'Student Name'),
          React.createElement('th', null, 'Course'),
          React.createElement('th', null, 'Fees Pending'),
          React.createElement('th', null, 'Last Payment Date'),
          React.createElement('th', null, 'Payment Due Date'),
          React.createElement('th', null, 'Status')
        )
      ),
      React.createElement(
        'tbody',
        null,
        filteredStudents.length === 0
          ? React.createElement(
              'tr',
              null,
              React.createElement(
                'td',
                { colSpan: 6, style: { textAlign: 'center', padding: '20px' } },
                'No students found for the selected filter.'
              )
            )
          : filteredStudents.map(function (student) {
              var dueDate = new Date(student.paymentDueDate);
              var isOverdue = dueDate < today && student.feesPending > 0;

              return React.createElement(
                'tr',
                { key: student.id, className: isOverdue ? 'overdue' : '' },
                React.createElement('td', null, student.name),
                React.createElement('td', null, student.course),
                React.createElement(
                  'td',
                  null,
                  student.feesPending > 0 ? '$' + student.feesPending : 'No Pending'
                ),
                React.createElement('td', null, student.lastPaymentDate),
                React.createElement('td', null, student.paymentDueDate),
                React.createElement('td', null, isOverdue ? 'Overdue' : 'On Time')
              );
            })
      )
    )
  );
}

export default FeesPendingReport;
