export const createPaymentToken = async (order: {
  orderId: string
  amount: number
  items: any[]
  customerPhone: string
}) => {
  const response = await fetch('https://dimsum-project.vercel.app/api/payment/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  })
  return response.json()
}

export const openSnapPayment = (token: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    (window as any).snap.pay(token, {
      onSuccess: () => resolve('success'),
      onPending: () => resolve('pending'),
      onError: () => reject('error'),
      onClose: () => reject('closed')
    })
  })
}