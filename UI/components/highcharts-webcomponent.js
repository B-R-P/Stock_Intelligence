class HighchartsComponent extends HTMLElement {
    static formAssociated = true;
  
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.formOwner = null; // Initialize form owner to null
    }
    get form() {
        return this.formOwner;
    }

    set form(owner) {
        this.formOwner = owner;
    }

    get name() {
        return this.getAttribute('name')||this.getAttribute('id') || 'highchart';
    }

    set name(value) {
        this.setAttribute('name', value);
    }
    get value() {
        return this.chart.series[0].options.data
    }
    set value(newValue) {
        let data= JSON.parse(newValue)
        if(data){
            this.chart.series[0].options.data=data
            this.chart.update()
            // this.renderChart()
        }
    }       
    connectedCallback() {
        this.shadowRoot.appendChild(this.container = document.createElement('div'));
        this.renderChart();
    }
    renderChart() {
        const options = this.getChartOptions();
        this.chart = new Highcharts.Chart(options);
    }
    getChartOptions() {
        const chartType = this.getAttribute('type');
        const titleText = this.getAttribute('title')
        const yAxisTitle = this.getAttribute('y-axis-title');
        const seriesData =  this.getAttribute('data')
        const zonesJSON = this.getAttribute('zones')
        const zoneAxis = this.getAttribute('zoneAxis')
        const draggable = this.getAttribute('draggable')==='true'
        const dragChangeColor = this.getAttribute('dragChangeColor')
        const linecolor = this.getAttribute('linecolor')
        let data = seriesData?JSON.parse(seriesData):[]
        let zones = zonesJSON?JSON.parse(zonesJSON):[]
        if (!Highcharts.chartTypes.includes(chartType)) {
            console.error(`Invalid chart type: ${chartType}. Defaulting to 'line'.`);
        }

        return {
            chart: {
                type: chartType||'line',
                renderTo: this.container
            },
            title: {
                text: titleText||''
            },
            xAxis: {
            	type: 'datetime'
            },

            yAxis: {
                title: {
                    text: yAxisTitle
                },
	            visible: yAxisTitle!=undefined
            },
            series: [{
            	showInLegend:false,
                color:linecolor||'cyan',
            	data:data,
            	dragDrop: {
		            draggableY: draggable
		        },
		        zoneAxis: zoneAxis||'y',
		        zones:zones,
		        point: {
		            events: {
		                drag: function(){ return (this.draggable!=false)&&draggable},
		                drop: function(){
                            if(!this.changed){
                                this.options.color= dragChangeColor
                                this.changed=true
                            }
                            return (this.draggable!=false)&&draggable
                        }
		            }
		        },


            }],
           credits: {
			    enabled: false//TODO: make it true in production(lICENSE needed)
		    },
        };
    }

    disconnectedCallback() {
        this.chart?.destroy()
    }

    static get observedAttributes() {
        return ['type', 'title', 'y-axis-title', 'data','zones','draggable', 'zoneAxis','linecolor','dragChangeColor','id','name'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (this.isConnected) {
            this.renderChart();
        }
    }
}
Highcharts.chartTypes = ['line', 'spline', 'area', 'areaspline', 'column', 'bar', 'pie', 'scatter', 'bubble', 'heatmap'];

customElements.define('highcharts-component', HighchartsComponent);