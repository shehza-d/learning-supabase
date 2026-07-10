async function logout() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    console.log(error.message);
    return; // early return / isky baad function nhi chalta
  }

  // alert("Logged out successfully!");

  // Redirect to login page
  window.location.href = "./login.html";
}

async function protectPage() {
  const { data } = await supabaseClient.auth.getUser();

  if (!data.user) {
    window.location.href = "./login.html";
  }
}

protectPage();


async function showUser() {
    const { data } = await supabaseClient.auth.getUser();

    if (data.user) {
        console.log(data.user.email);
        console.log(data.user.user_metadata.name);
    }
}

// showUser(); pending
