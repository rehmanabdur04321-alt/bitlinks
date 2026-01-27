"use client";
import Link from "next/link";
import { useState } from "react";

const Shorten = () => {
  const [url, seturl] = useState("");
  const [shorturl, setshorturl] = useState("");
  const [generated, setgenerated] = useState("");

  const generate = () => {
    if (!url || !shorturl) {
      alert("Please fill all fields");
      return;
    }

    fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, shorturl }),
    })
      .then(async (response) => {
        const text = await response.text();
        try {
          return JSON.parse(text);
        } catch {
          throw new Error("Invalid server response");
        }
      })
      .then((result) => {
        if (!result.success) {
          alert(result.message);
          return;
        }

        setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);
        seturl("");
        setshorturl("");
        alert(result.message);
      })
      .catch((err) => {
        console.error(err);
        alert("Server error. Check console.");
      });
  };

  return (
    <div className="mx-auto max-w-lg bg-purple-100 m-18 p-8 rounded-lg flex flex-col gap-4">
      <h1 className="font-bold text-2xl">Generate your short URLs</h1>
      <div className="flex flex-col gap-2">
        <input
          value={url}
          className="bg-white p-2 rounded-md"
          type="text"
          placeholder="Enter your URL"
          onChange={(e) => seturl(e.target.value)}
        />
        <input
          value={shorturl}
          className="p-2 focus:outline-purple-600 bg-white rounded-md"
          type="text"
          placeholder="Enter your preferred short URL Text"
          onChange={(e) => setshorturl(e.target.value)}
        />
        <button
          onClick={generate}
          className="bg-purple-500 text-white my-3 shadow rounded-lg p-3 py-1.5 font-bold"
        >
          Generate
        </button>
      </div>
      {generated && (
        <code>
          Your Link: <Link target="_blank" href={generated}>{generated}</Link>
        </code>
      )}
    </div>
  );
};

export default Shorten;
