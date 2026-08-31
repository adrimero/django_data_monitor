/**
 * For usage, visit Chart.js docs https://www.chartjs.org/docs/latest/
 */
const chartLabelsEl = document.getElementById('chart-labels')
const chartDataEl = document.getElementById('chart-data')

// Si el template no inyectó datos reales (chart-labels/chart-data), se usan valores de ejemplo.
const chartLabels = chartLabelsEl ? JSON.parse(chartLabelsEl.textContent) : ['Hito 1', 'Hito 2', 'Hito 3', 'Hito 4', 'Hito 5', 'Hito 6', 'Hito 7']
const chartValues = chartDataEl ? JSON.parse(chartDataEl.textContent) : [43, 48, 40, 54, 67, 73, 70]

const lineConfig = {
  type: 'line',
  data: {
    labels: chartLabels,
    datasets: [
      {
        label: 'Long. promedio de título',
        /**
         * These colors come from Tailwind CSS palette
         * https://tailwindcss.com/docs/customizing-colors/#default-color-palette
         */
        backgroundColor: '#0694a2',
        borderColor: '#0694a2',
        data: chartValues,
        fill: false,
      },
    ],
  },
  options: {
    responsive: true,
    /**
     * Default legends are ugly and impossible to style.
     * See examples in charts.html to add your own legends
     *  */
    legend: {
      display: false,
    },
    tooltips: {
      mode: 'index',
      intersect: false,
    },
    hover: {
      mode: 'nearest',
      intersect: true,
    },
    scales: {
      x: {
        display: true,
        scaleLabel: {
          display: true,
          labelString: 'Month',
        },
      },
      y: {
        display: true,
        scaleLabel: {
          display: true,
          labelString: 'Value',
        },
      },
    },
  },
}

// change this to the id of your chart element in HMTL
const lineCtx = document.getElementById('line')
window.myLine = new Chart(lineCtx, lineConfig)
