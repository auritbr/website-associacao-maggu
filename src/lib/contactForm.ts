const WEB3FORMS_ACCESS_KEY = "99c97fea-b72e-451d-b238-96e9513c53d5";

export async function submitContactForm(formData: FormData, request: typeof fetch = fetch) {
  formData.set("access_key", WEB3FORMS_ACCESS_KEY);
  formData.set("from_name", "Site Associação Maggu");
  const response = await request("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData,
    headers: { Accept: "application/json" },
  });
  const result: unknown = await response.json();
  if (
    !response.ok ||
    typeof result !== "object" ||
    result === null ||
    !("success" in result) ||
    result.success !== true
  ) {
    throw new Error(
      response.status === 429
        ? "Muitas tentativas de envio. Aguarde alguns minutos e tente novamente."
        : "Não foi possível enviar sua mensagem. Tente novamente ou entre em contato por e-mail.",
    );
  }
}
