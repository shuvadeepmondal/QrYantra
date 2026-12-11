declare module "qrcode" {
  type ErrorCorrectionLevel = "L" | "M" | "Q" | "H"

  interface QRCodeOptions {
    width?: number
    margin?: number
    color?: {
      dark?: string
      light?: string
    }
    errorCorrectionLevel?: ErrorCorrectionLevel
    type?: "svg"
  }

  export function toCanvas(
    canvas: HTMLCanvasElement,
    text: string,
    options?: QRCodeOptions
  ): Promise<void>

  export function toString(text: string, options?: QRCodeOptions): Promise<string>
}
