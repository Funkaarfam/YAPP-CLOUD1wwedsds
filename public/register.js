googleBtn.addEventListener("click", async (event) => {
  event.preventDefault(); // <- Add this!
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    window.location.href = `verify.html?email=${encodeURIComponent(user.email)}`;
  } catch (error) {
    const cleanMessage = error.message.replace("Firebase: ", "").replace(/\(auth\/.*\)\.?/, "");
    errorMessage.innerText = cleanMessage.charAt(0).toUpperCase() + cleanMessage.slice(1);
  }
});
