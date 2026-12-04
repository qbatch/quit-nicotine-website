// Draws the social sharing image and a draft set of App Store promotional images
// from genuine captures. Run from the repository root:
//   swift scripts/make-promo-images.swift
// App Store set: 1320x2868 (6.9-inch display). Check Apple's current screenshot
// specification before uploading. Nothing here has been submitted.
import AppKit

let space = CGColorSpace(name: CGColorSpace.sRGB)!
func color(_ hex: Int) -> NSColor {
    NSColor(srgbRed: CGFloat(hex >> 16 & 0xFF) / 255, green: CGFloat(hex >> 8 & 0xFF) / 255,
            blue: CGFloat(hex & 0xFF) / 255, alpha: 1)
}
func serif(_ size: CGFloat) -> NSFont {
    let base = NSFont.systemFont(ofSize: size, weight: .semibold)
    return base.fontDescriptor.withDesign(.serif).flatMap { NSFont(descriptor: $0, size: size) } ?? base
}
func load(_ path: String) -> NSImage {
    guard let image = NSImage(contentsOfFile: path) else { fatalError("Missing \(path)") }
    return image
}

/// Top-left origin drawing into an opaque bitmap, written as PNG.
func render(_ width: Int, _ height: Int, to path: String, _ draw: (CGContext) -> Void) {
    let context = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: 0,
                            space: space, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
    context.translateBy(x: 0, y: CGFloat(height))
    context.scaleBy(x: 1, y: -1)
    context.interpolationQuality = .high
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(cgContext: context, flipped: true)
    draw(context)
    NSGraphicsContext.restoreGraphicsState()
    let data = NSBitmapImageRep(cgImage: context.makeImage()!).representation(using: .png, properties: [:])!
    try! data.write(to: URL(fileURLWithPath: path))
}

func fill(_ rect: NSRect, _ hex: Int, radius: CGFloat = 0) {
    color(hex).setFill()
    NSBezierPath(roundedRect: rect, xRadius: radius, yRadius: radius).fill()
}

func text(_ string: String, in rect: NSRect, font: NSFont, hex: Int, centered: Bool) {
    let style = NSMutableParagraphStyle()
    style.alignment = centered ? .center : .left
    style.lineHeightMultiple = 0.98
    NSAttributedString(string: string, attributes: [.font: font, .foregroundColor: color(hex), .paragraphStyle: style])
        .draw(with: rect, options: .usesLineFragmentOrigin)
}

/// Capture in a thin dark bezel; the capture itself is not cropped or covered.
func phone(_ image: NSImage, x: CGFloat, y: CGFloat, width: CGFloat) {
    let height = width * 2622 / 1206
    let bezel = width * 0.03
    fill(NSRect(x: x - bezel, y: y - bezel, width: width + bezel * 2, height: height + bezel * 2),
         0x1F2A23, radius: width * 0.165)
    NSGraphicsContext.saveGraphicsState()
    let screen = NSRect(x: x, y: y, width: width, height: height)
    NSBezierPath(roundedRect: screen, xRadius: width * 0.14, yRadius: width * 0.14).addClip()
    image.draw(in: screen, from: .zero, operation: .sourceOver, fraction: 1, respectFlipped: true, hints: nil)
    NSGraphicsContext.restoreGraphicsState()
}

let source = "assets-source/app-screenshots"
let icon = load("assets-source/AppIcon.png")
try? FileManager.default.createDirectory(atPath: "assets-source/app-store-promo", withIntermediateDirectories: true)

render(1200, 630, to: "public/images/brand/og.png") { _ in
    fill(NSRect(x: 0, y: 0, width: 1200, height: 630), 0xF7F6F0)
    fill(NSRect(x: 730, y: 60, width: 400, height: 700), 0xE3EDE3, radius: 200)
    NSGraphicsContext.saveGraphicsState()
    NSBezierPath(roundedRect: NSRect(x: 80, y: 80, width: 96, height: 96), xRadius: 22, yRadius: 22).addClip()
    icon.draw(in: NSRect(x: 80, y: 80, width: 96, height: 96), from: .zero, operation: .sourceOver, fraction: 1, respectFlipped: true, hints: nil)
    NSGraphicsContext.restoreGraphicsState()
    text("Reset", in: NSRect(x: 196, y: 96, width: 300, height: 80), font: .systemFont(ofSize: 52, weight: .bold), hex: 0x24332B, centered: false)
    text("A fresh start,\nat your own pace.", in: NSRect(x: 80, y: 236, width: 640, height: 200), font: serif(66), hex: 0x24332B, centered: false)
    text("An iPhone app for adults changing nicotine habits.", in: NSRect(x: 80, y: 466, width: 640, height: 80), font: .systemFont(ofSize: 26), hex: 0x52645A, centered: false)
    phone(load("\(source)/today-cutdown-light.png"), x: 785, y: 120, width: 290)
}

let slides: [(String, String)] = [
    ("today-cutdown", "One small step\nat a time"),
    ("setup-goal", "Quit completely,\nor cut down"),
    ("insights", "See your own\nprogress"),
    ("craving-help", "A moment of support\nfor cravings"),
    ("slip-saved", "A slip is not\na restart"),
    ("privacy-data", "Your records stay\non your iPhone"),
]
for (index, slide) in slides.enumerated() {
    render(1320, 2868, to: "assets-source/app-store-promo/\(index + 1)-\(slide.0).png") { _ in
        fill(NSRect(x: 0, y: 0, width: 1320, height: 2868), 0xE3EDE3)
        text(slide.1, in: NSRect(x: 60, y: 170, width: 1200, height: 360), font: serif(108), hex: 0x24332B, centered: true)
        phone(load("\(source)/\(slide.0)-light.png"), x: 170, y: 590, width: 980)
    }
}
print("Wrote og.png and \(slides.count) App Store promo images")
