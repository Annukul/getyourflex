export function getUserIdFromLocalStorage() {
  const data = localStorage.getItem("a0")

  if (data) {
    const parsedData = JSON.parse(data)
    if (parsedData && parsedData.state.userDetails && parsedData.state.userDetails.id) {
      return parsedData.state.userDetails.id
    }
  }

  return null
}
