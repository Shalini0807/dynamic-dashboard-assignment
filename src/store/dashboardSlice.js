import { createSlice } from '@reduxjs/toolkit';

const allWidgets = [
  // CSPM Widgets
  {
    id: 'cloud_accounts',
    name: 'Cloud Accounts',
    type: 'chart-donut',
    data: { total: 2, series: [{ name: 'Connected', value: 2 }, { name: 'Not Connected', value: 2 }] },
    categoryId: 'cspm_dashboard',
  },
  {
    id: 'risk_assessment',
    name: 'Cloud Account Risk Assessment',
    type: 'chart-donut-detailed',
    data: { total: 9659, series: [
      { name: 'Failed', value: 1889 },
      { name: 'Warning', value: 68 },
      { name: 'Not available', value: 38 },
      { name: 'Passed', value: 7263 }
    ]},
    categoryId: 'cspm_dashboard',
  },
  // CWPP Widgets
  {
    id: 'namespace_alerts',
    name: 'Top 5 Namespace Specific Alerts',
    type: 'placeholder-chart',
    categoryId: 'cwpp_dashboard',
  },
  {
    id: 'workload_alerts',
    name: 'Workload Alerts',
    type: 'placeholder-chart',
    categoryId: 'cwpp_dashboard',
  },
  // Registry Scan Widgets
  {
    id: 'risk_scan',
    name: 'Image Risk Assessment',
    type: 'chart-stacked-bar',
    data: { totalLabel: "Total Vulnerabilities", totalValue: 1470, series: [
      { name: 'Critical', value: 9 },
      { name: 'High', value: 190 },
      { name: 'Medium', value: 450 },
      { name: 'Low', value: 821 },
    ]},
    categoryId: 'registry_scan',
  },
  {
    id: 'security_issues',
    name: 'Image Security Issues',
    type: 'chart-stacked-bar',
    data: { totalLabel: "Total Images", totalValue: 2, series: [
      { name: 'Critical', value: 2 },
      { name: 'High', value: 2 },
      { name: 'Medium', value: 0 },
      { name: 'Low', value: 0 },
    ]},
    categoryId: 'registry_scan',
  },
];


const initialState = {
  sections: [
    {
      id: 'cnapp',
      title: 'CNAPP DASHBOARD',
      categories: [
        {
          id: 'cspm_dashboard',
          title: 'CSPM Executive Dashboard',
          widgets: [allWidgets[0], allWidgets[1]],
        }
      ]
    },
    {
      id: 'cwpp',
      title: '', // No main title for this section
      categories: [
        {
          id: 'cwpp_dashboard',
          title: 'CWPP Dashboard:',
          widgets: [allWidgets[2], allWidgets[3]],
        }
      ]
    },
    {
      id: 'registry',
      title: '', // No main title for this section
      categories: [
        {
          id: 'registry_scan',
          title: 'Registry Scan',
          widgets: [allWidgets[4], allWidgets[5]],
        }
      ]
    }
  ],
  availableWidgets: allWidgets,
};


export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    // NEW REDUCER TO CREATE A WIDGET
    createCustomWidget: (state, action) => {
      const { categoryId, name, content } = action.payload;
      const newWidget = {
        id: `custom-${new Date().getTime()}`, // Simple unique ID
        name,
        content,
        type: 'text', // All custom widgets are text-based
        categoryId,
      };
      
      // Add to the list of available widgets so it can be re-added later
      state.availableWidgets.push(newWidget);

      // Add the new widget to the correct category on the dashboard
      for (const section of state.sections) {
        const category = section.categories.find(c => c.id === categoryId);
        if (category) {
          category.widgets.push(newWidget);
          break;
        }
      }
    },
    setCategoryWidgets: (state, action) => {
      const { categoryId, widgetIds } = action.payload;
      for (const section of state.sections) {
        const category = section.categories.find(c => c.id === categoryId);
        if (category) {
          category.widgets = state.availableWidgets.filter(w => widgetIds.includes(w.id));
          break;
        }
      }
    },
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      for (const section of state.sections) {
        const category = section.categories.find(c => c.id === categoryId);
        if (category) {
          category.widgets = category.widgets.filter(w => w.id !== widgetId);
          break;
        }
      }
    },
  },
});

export const { createCustomWidget, setCategoryWidgets, removeWidget } = dashboardSlice.actions;
export default dashboardSlice.reducer;