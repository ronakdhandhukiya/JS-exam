function target(input) {

  const line = input.trim().split("\n");
  const t = Number(line[0]);
  let lineIndex = 1;

  for (let i = 0; i < t; i++) {
    const [n, m] = line[lineIndex].trim().split(" ").map(Number);
    lineIndex++;

    const arr = line[lineIndex].trim().split(" ").map(Number);
    lineIndex++;

    let count = 0;
    for (let j = 0; j < n; j++) {
      if (arr[j] > m) {
        count++;
      }
    }

    console.log(count);
  }
}

const input =
 `2
4 3
1 2 3 4
5 2
1 2 3 4 5`;



target(input);