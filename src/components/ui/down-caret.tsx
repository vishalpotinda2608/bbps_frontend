
function DownCaretIcon({padding = true}) {
  return (
    <svg
                  width="12"
                  height="12"
                  viewBox="0 0 10 6"
                  className={`${padding ? "ml-1" : "ml-0"}`}
                  fill="#0e7077"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M0 0L5 6L10 0H0Z" />
                </svg>
  )
}
export default DownCaretIcon
