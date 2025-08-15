import cluster from "cluster";
import { cpus } from "os";

const numCPUs = cpus().length;

console.log(`Number of CPUs: ${numCPUs}`);

if (cluster.isPrimary) {
  console.log(`Primary process is running with PID: ${process.pid}`);

  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on("online", (worker) => {
    console.log(`Worker ${worker.process.pid} is online`);
  });

  cluster.on("exit", (worker, code, signal) => {
    console.log(
      `Worker ${worker.process.pid} died with code: ${code}, and signal: ${signal}`
    );
  });
} else {
  console.log(`Child process is running with PID: ${process.pid}`);

  // Here you can add the code for the worker to handle requests or perform tasks

  let sum = 0;
  for (let i = 0; i < 100000000; i++) {
    sum += i;
  }
  console.log(sum);
}
