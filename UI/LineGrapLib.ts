interface Point {
  y: number; 
  x: number; 
}

/**
 * A utility class for drawing line graphs on a canvas.
 */
export class LineGraphLibrary {
  private static readonly pointRadius: number = 5; // Radius of the data points
  private static dataPoints: Point[] = []; // Array to store data points
  private static minPointY: number = Number.MIN_VALUE; // Minimum y axis for draggable point
  /**
   * Draws a line graph on the specified canvas context.
   * @param canvas - The HTML canvas element to draw on
   * @param ctx - The 2D rendering context of the canvas
   * @param lineColor - Optional color of the line connecting the points
   * @param lineWidth - Optional width of the line connecting the points
   */
  public static drawLineGraph(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, lineColor?: string, lineWidth?: number): void {
    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw the line connecting the data points
    ctx.beginPath();
    ctx.moveTo(this.dataPoints[0].x, this.dataPoints[0].y);
    for (let i = 1; i < this.dataPoints.length; i++) {
      ctx.lineTo(this.dataPoints[i].x, this.dataPoints[i].y);
    }
    ctx.strokeStyle = lineColor || "blue";
    ctx.lineWidth = lineWidth || 2;
    ctx.stroke();

    // Draw draggable points
    ctx.fillStyle = "red";
    for (const point of this.dataPoints) {
      ctx.beginPath();
      ctx.arc(point.x, point.y, this.pointRadius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /**
   * Handles the mouse down event for dragging data points.
   * @param event - The mouse event
   * @param canvas - The HTML canvas element
   * @param ctx - The 2D rendering context of the canvas
   */
  public static handleMouseDown(event: MouseEvent, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
    const rect = canvas.getBoundingClientRect();
    const mouseY = event.clientY - rect.top;
    if(mouseY<this.minPointY) return
    const mouseX = event.clientX - rect.left;
    const topCorner = {x:rect.right,y:rect.top}
    for (let i = 0; i < this.dataPoints.length; i++) {
      if (!this.pointClicked(mouseX, mouseY, this.dataPoints[i])) {
        const point1 = this.dataPoints[i];
        const point2 = i<this.dataPoints.length-1?this.dataPoints[i + 1]:topCorner;
        const minX = Math.min(point1.x, point2.x);
        const maxX = Math.max(point1.x, point2.x);
        const minY = Math.min(point1.y, point2.y);
        const maxY = Math.max(point1.y, point2.y);
        if (mouseX >= minX && mouseX <= maxX && mouseY >= minY && mouseY <= maxY) {
          const newPoint = { x: mouseX, y: mouseY };
          this.dataPoints.splice(i + 1, 0, newPoint);
        }
        continue
      }
      const handleMouseMove = (event: MouseEvent) => {
        const newMouseY = event.clientY - rect.top;
        const newMouseX = event.clientX - rect.left;
        this.dataPoints[i].x = newMouseX;
        this.dataPoints[i].y = newMouseY;
        this.drawLineGraph(canvas, ctx);
      };

      const handleMouseUp = () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      break;
    }
  }

  /**
   * Checks if a point is clicked (within a certain radius).
   * @param x - The x-coordinate of the click
   * @param y - The y-coordinate of the click
   * @param point - The point to check against
   * @returns True if the point is clicked, false otherwise
   */
  private static pointClicked(x: number, y: number, point: Point): boolean {
    return Math.sqrt((x - point.x) ** 2 + (y - point.y) ** 2) <= this.pointRadius;
  }

  /**
   * Adds a data point to the graph.
   * @param x - The x-coordinate of the point
   * @param y - The y-coordinate of the point
   */
  public static addPoint(x: number, y: number) {
    this.dataPoints.push({ x, y});
  }

  /**
   * Retrieves the array of data points.
   * @returns An array of data points
   */
  public static getDataPoints(): Point[] {
    return this.dataPoints;
  }
  public static changeMinY(y:number){
    this.minPointY = y;
  }
}


