// A constant speed is a simplifying assumption over geological time.
// One million millimetres is one kilometre.
export function displacementKm(mmPerYear, years) {
  return (mmPerYear * years) / 1000000
}

// All sediment masses use million tonnes per year.
// A negative balance means the deposit is losing mass.
export function sedimentBalance(input, trapPercent, exported) {
  const delivered = input * (1 - trapPercent / 100)
  return delivered - exported
}
