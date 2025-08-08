export interface SVGIconProps {
  className?: string
  strokeWidth?: number
  color?: string
  onClick?: () => void
  size?: "default" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "poster"
}

const getHeightWidthBySize = (
  size: "default" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "poster"
) => {
  let dimensions = { height: 24, width: 24 }

  switch (size) {
    case "xs":
      dimensions = { height: 14, width: 14 }
      break
    case "sm":
      dimensions = { height: 18, width: 18 }
      break
    case "md":
      dimensions = { height: 22, width: 22 }
      break
    case "lg":
      dimensions = { height: 26, width: 26 }
      break
    case "xl":
      dimensions = { height: 30, width: 30 }
      break
    case "2xl":
      dimensions = { height: 34, width: 34 }
      break
    case "3xl":
      dimensions = { height: 38, width: 38 }
      break
    case "poster":
      dimensions = { height: 70, width: 70 }
      break
    case "default":
      dimensions = { height: 24, width: 24 }
      break
  }

  return dimensions
}

export const GoogleIcon = (props: SVGIconProps) => {
  const {
    strokeWidth = 2,
    color = "",
    className = "",
    onClick = () => {},
    size = "default",
  } = props

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={getHeightWidthBySize(size).width}
      height={getHeightWidthBySize(size).height}
      viewBox="0 0 48 48"
      fill="none"
      //   stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} ${color}`}
      onClick={onClick}
      x="0px"
      y="0px"
    >
      <path
        fill="#FFC107"
        d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
      ></path>
      <path
        fill="#FF3D00"
        d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
      ></path>
      <path
        fill="#4CAF50"
        d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
      ></path>
      <path
        fill="#1976D2"
        d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
      ></path>
    </svg>
  )
}
