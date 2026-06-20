
import React, { useState } from 'react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, FileText, Calendar, TrendingUp, DollarSign, Wallet } from 'lucide-react';

import {monthlyData} from './app3'

const ReportsDashboard = () => {
  // Sample data - replace with your actual data
  const [timeFilter, setTimeFilter] = useState('6months');
  
  // Monthly trend data
//   const monthlyData = [
//     { month: 'May 2024', income: 5000, expenses: 3200, savings: 1800 },
//     { month: 'Jun 2024', income: 5200, expenses: 3400, savings: 1800 },
//     { month: 'Jul 2024', income: 5100, expenses: 3100, savings: 2000 },
//     { month: 'Aug 2024', income: 5300, expenses: 3500, savings: 1800 },
//     { month: 'Sep 2024', income: 5400, expenses: 3300, savings: 2100 },
//     { month: 'Oct 2024', income: 5500, expenses: 3600, savings: 1900 }
//   ];

  // Expense breakdown by category filter  by expenses the array by category
  const expenseCategories = [
    { name: 'Food', value: 800, color: '#ef4444' },
    { name: 'Transport', value: 500, color: '#f97316' },
    { name: 'Rent', value: 1200, color: '#eab308' },
    { name: 'Utilities', value: 300, color: '#22c55e' },
    { name: 'Entertainment', value: 400, color: '#3b82f6' },
    { name: 'Others', value: 400, color: '#a855f7' }
  ];

  // Calculate totals
  const totalIncome = monthlyData.reduce((sum, item) => sum + item.income, 0);
  const totalExpenses = monthlyData.reduce((sum, item) => sum + item.expenses, 0);
  const totalSavings = monthlyData.reduce((sum, item) => sum + item.savings, 0);
  const savingsRate = ((totalSavings / totalIncome) * 100).toFixed(1);

  // Export functions
  const exportToPDF = () => {
    alert('PDF Export functionality - integrate with jsPDF library');
  };

  const exportToCSV = () => {
    const csv = [
      ['Month', 'Income', 'Expenses', 'Savings'],
      ...monthlyData.map(d => [d.month, d.income, d.expenses, d.savings])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'budget-report.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 Reports Dashboard</h1>
          <p className="text-gray-600">Comprehensive overview of your financial health</p>
        </div>

        {/* Time Filter */}
        <div className="mb-6 flex gap-2">
          {['30days', '3months', '6months', '1year'].map(filter => (
            <button
              key={filter}
              onClick={() => setTimeFilter(filter)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeFilter === filter
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {filter === '30days' ? 'Last 30 Days' : 
               filter === '3months' ? 'Last 3 Months' :
               filter === '6months' ? 'Last 6 Months' : 'Last Year'}
            </button>
          ))}
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Total Income</h3>
              <TrendingUp className="text-green-500" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-900">${totalIncome.toLocaleString()}</p>
            <p className="text-sm text-green-600 mt-1">+5.2% from last period</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Total Expenses</h3>
              <DollarSign className="text-red-500" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-900">${totalExpenses.toLocaleString()}</p>
            <p className="text-sm text-red-600 mt-1">+3.1% from last period</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Total Savings</h3>
              <Wallet className="text-blue-500" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-900">${totalSavings.toLocaleString()}</p>
            <p className="text-sm text-blue-600 mt-1">+12.4% from last period</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-medium">Savings Rate</h3>
              <Calendar className="text-purple-500" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-900">{savingsRate}%</p>
            <p className="text-sm text-purple-600 mt-1">Above average!</p>
          </div>
        </div>

        {/* Income vs Expenses Chart */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Income vs Expenses Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `$${value}`} />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} name="Income" />
              <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} name="Expenses" />
              <Line type="monotone" dataKey="savings" stroke="#3b82f6" strokeWidth={2} name="Savings" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Expense Breakdown Pie Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Expense Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {expenseCategories.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                  <span className="text-sm text-gray-700">{cat.name}: ${cat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Analysis */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Category Analysis</h2>
            <div className="space-y-4">
              {expenseCategories.map((cat) => {
                const percentage = (cat.value / totalExpenses) * 100;
                return (
                  <div key={cat.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                      <span className="text-sm text-gray-600">${cat.value} ({percentage.toFixed(1)}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="h-2.5 rounded-full"
                        style={{ width: `${percentage}%`, backgroundColor: cat.color }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Monthly Comparison Table */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Month</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Income</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Expenses</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Savings</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Savings Rate</th>
                </tr>
              </thead>
              <tbody>
                {monthlyData.map((data, index) => {
                  const rate = ((data.savings / data.income) * 100).toFixed(1);
                  return (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-900">{data.month}</td>
                      <td className="py-3 px-4 text-right text-green-600 font-medium">${data.income.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-red-600 font-medium">${data.expenses.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-blue-600 font-medium">${data.savings.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-purple-600 font-medium">{rate}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Export Buttons */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Export Reports</h2>
          <div className="flex gap-4">
            <button
              onClick={exportToPDF}
              className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              <FileText size={20} />
              Export as PDF
            </button>
            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              <Download size={20} />
              Export as CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsDashboard;