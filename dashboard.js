function goToPage(page) {
  window.location.href = page;
}


async function testBackendConnection() {
  try {
    const response = await fetch("http://localhost:5000/api/health");
    const data = await response.json();

    console.log("Backend response:", data);
  } catch (error) {
    console.error("Backend connection failed:", error);
  }
}

testBackendConnection();
