
import express from "express";

const app = express();

app.use(express.json());

app.get("/find_even", (req, res) => {
	const num = Number(req.query.num)

	if (isNaN(num)) {
		return res.status(400).json({ error: "Invalid input" });
	}

	const resp = num % 2 == 0 ? res.json({ result: 'Even' }) : res.json({ result: 'Odd' });
	return resp;
})

function isPrime(num: number) {
	if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}


app.post("/find_prime", (req, res) => {
  const { num } = req.body;

  if (typeof num !== "number" || isNaN(num)) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const result = isPrime(num) ? "Prime" : "Not Prime";

  return res.json({ result });
});


export default app;