// Reusable chart configuration for consistent styling
export const chartColors = {
  primary: '#8b5cf6',
  secondary: '#ec4899',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  background: '#f3f4f6',
}

export const commonChartProps = {
  margin: { top: 20, right: 30, left: 20, bottom: 5 },
  style: { backgroundColor: 'transparent' },
}

export const tooltipStyle = {
  contentStyle: {
    backgroundColor: 'white',
    borderRadius: '8px',
    border: 'none',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
}

// You can export custom hooks for chart data transformation if needed
export const formatStudyData = (rawData) => {
  // Example: transform backend data into recharts format
  return rawData.map(item => ({
    name: item.subject__name || item.name,
    score: item.avg_score || item.value,
  }))
}