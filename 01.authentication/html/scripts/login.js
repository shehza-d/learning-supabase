async function login(event) {
  event.preventDefault();

  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  const response = await supabaseClient.auth.signInWithPassword({
    email,
    password,
    options: {
      // emailRedirectTo: `${window.location.origin}/pages/profile.html.html`,
    },
  });
  console.log("response: ", response);
  console.log("response: ", JSON.stringify(response));

  if (response.error) {
    console.log(response.error.message);
  } else {
    window.location.href = "./profile.html";
  }
}
