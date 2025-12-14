interface Vector {
  x: number
  y: number
}

export class PerlinNoise {
  public grid: Vector[][] = []
  public memory: Map<string, number> = new Map()

  constructor(nodes: number) {
    this.seed(nodes)
  }

  seed(nodes: number): void {
    this.grid = this.generateGrid(nodes)
    this.memory = new Map()
  }

  private randomVector(): Vector {
    const theta = Math.random() * 2 * Math.PI

    return {
      x: Math.cos(theta),
      y: Math.sin(theta),
    }
  }

  private generateGrid(nodes: number): Vector[][] {
    const grid: Vector[][] = []

    for (let i = 0; i < nodes; i++) {
      const row = []

      for (let j = 0; j < nodes; j++) {
        row.push(this.randomVector())
      }

      grid.push(row)
    }

    return grid
  }

  private perlinGetIntensity(
    x: number,
    y: number,
  ): number {
    const memoryKey = `${x},${y}`

    if (this.memory.has(memoryKey)) {
      return this.memory.get(memoryKey)!
    }

    const xf = Math.floor(x)
    const yf = Math.floor(y)
    const tl = this.dotProductGrid(x, y, xf, yf)
    const tr = this.dotProductGrid(x, y, xf + 1, yf)
    const bl = this.dotProductGrid(x, y, xf, yf + 1)
    const br = this.dotProductGrid(x, y, xf + 1, yf + 1)
    const xt = this.linearInterpolate(x - xf, tl, tr)
    const xb = this.linearInterpolate(x - xf, bl, br)
    const v = this.linearInterpolate(y - yf, xt, xb)

    this.memory.set(memoryKey, v)

    return v
  }

  private dotProductGrid(
    x: number,
    y: number,
    vertX: number,
    vertY: number,
  ): number {
    const gridX = vertX % this.grid.length
    const gridY = vertY % this.grid.length
    const gradient = this.grid[gridY]![gridX]!
    const distance = { x: x - vertX, y: y - vertY }
    return distance.x * gradient.x + distance.y * gradient.y
  }

  private smooth(x: number): number {
    return 6 * x ** 5 - 15 * x ** 4 + 10 * x ** 3
  }

  private linearInterpolate(x: number, a: number, b: number): number {
    return a + this.smooth(x) * (b - a)
  }

  private hexToRgb(hex: string): { r: number, g: number, b: number } {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)

    return result
      ? {
          r: parseInt(result[1]!, 16),
          g: parseInt(result[2]!, 16),
          b: parseInt(result[3]!, 16),
        }
      : { r: 0, g: 0, b: 0 }
  }

  private interpolateColor(
    color1: { r: number, g: number, b: number },
    color2: { r: number, g: number, b: number },
    factor: number,
  ): { r: number, g: number, b: number } {
    return {
      r: Math.round(color1.r + (color2.r - color1.r) * factor),
      g: Math.round(color1.g + (color2.g - color1.g) * factor),
      b: Math.round(color1.b + (color2.b - color1.b) * factor),
    }
  }

  public drawNoise(
    context: CanvasRenderingContext2D,
    resolution: number,
    displaySize: number,
    offset: number,
    lightColor: string,
    darkColor: string,
  ): void {
    const tempCanvas = document.createElement('canvas')
    tempCanvas.width = resolution
    tempCanvas.height = resolution
    const tempContext = tempCanvas.getContext('2d')!
    const imageData = tempContext.createImageData(resolution, resolution)
    const data = imageData.data

    const lightRgb = this.hexToRgb(lightColor)
    const darkRgb = this.hexToRgb(darkColor)

    for (let y = 0; y < resolution; y++) {
      for (let x = 0; x < resolution; x++) {
        const intensity = this.perlinGetIntensity((x + offset) / (resolution / 16), (y + offset) / (resolution / 16))
        const normalized = (intensity + 1) / 2
        const color = this.interpolateColor(darkRgb, lightRgb, normalized)
        const index = (y * resolution + x) * 4
        data[index] = color.r
        data[index + 1] = color.g
        data[index + 2] = color.b
        data[index + 3] = 255
      }
    }

    tempContext.putImageData(imageData, 0, 0)
    context.drawImage(tempCanvas, 0, 0, displaySize, displaySize)
  }
}
