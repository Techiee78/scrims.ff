import * as React from "react"

/**
 * Plain image. Legacy media-transform props from the old scaffold
 * (fittingType, focalPoint, originWidth/Height, quality) are accepted and
 * dropped so existing call sites keep working unchanged.
 */
const EMPTY_IMAGE =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><rect width="1" height="1" fill="rgba(255,255,255,0.04)"/></svg>',
  )

const Image = React.forwardRef(
  (
    {
      src,
      fittingType: _fittingType,
      originWidth: _originWidth,
      originHeight: _originHeight,
      focalPointX: _focalPointX,
      focalPointY: _focalPointY,
      quality: _quality,
      ...props
    },
    ref,
  ) => {
    void _fittingType
    void _originWidth
    void _originHeight
    void _focalPointX
    void _focalPointY
    void _quality
    if (!src) {
      return <img ref={ref} src={EMPTY_IMAGE} {...props} data-empty-image />
    }
    return <img ref={ref} src={src} {...props} />
  },
)
Image.displayName = "Image"

export { Image }
