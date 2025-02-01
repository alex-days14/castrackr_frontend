

export function cashify(amount: number) {
    return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
    }).format(amount)
}

export function formatDate(isoString: string) {
    const date = new Date(isoString)

    const formatter = new Intl.DateTimeFormat("es-MX", {
        month: "long",
        day: "numeric",
        year: "numeric"
    })

    return formatter.format(date)
}