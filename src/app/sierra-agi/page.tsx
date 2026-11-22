import Link from "next/link";
import { TrustPage } from "@/components/TrustPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

export const metadata = pageMeta({
  title: "Looking for the old agifans.com? Sierra AGI and PICEDIT",
  description:
    "Until 2026 agifans.com was Lance Ewing's site about Sierra's Adventure Game Interpreter and the PICEDIT picture editor. Where that work can be found now.",
  path: "/sierra-agi",
});

export default function SierraAgiPage() {
  return (
    <TrustPage
      title="Looking for the old agifans.com?"
      path="/sierra-agi"
      lead="This address used to be about a different AGI: the Adventure Game Interpreter behind Sierra's classic adventure games. Here is where that went."
    >
      <h2>What used to be here</h2>
      <p>
        From 2010 until the summer of 2026, agifans.com was the personal site of Lance Ewing, a long-time fan of AGI, the{" "}
        <a href="https://en.wikipedia.org/wiki/Adventure_Game_Interpreter" target="_blank" rel="noopener">
          Adventure Game Interpreter
        </a>{" "}
        that Sierra used in the 1980s for games such as King&apos;s Quest, Space Quest and Police Quest. It was the home of PICEDIT, his editor for
        AGI picture resources, of a demo called The Ruby Cast, and of his notes on AGI utilities and history.
      </p>
      <p>
        If you followed a link to a page such as <code>/picedit</code>, <code>/the-ruby-cast</code> or one of the PICEDIT release notes, that is
        why you have landed here. Those pages are no longer at this address.
      </p>

      <h2>Where to find that work now</h2>
      <ul>
        <li>
          <a href="https://github.com/lanceewing/picedit" target="_blank" rel="noopener">
            PICEDIT on GitHub
          </a>
          : the source code and releases of the Java version of the picture editor.
        </li>
        <li>
          <a href="https://github.com/lanceewing/agile-gdx" target="_blank" rel="noopener">
            AGILE on GitHub
          </a>
          : his AGI interpreter, which the old site described as a way to play original and fan-made AGI games in a web browser. The old site
          linked to it running at{" "}
          <a href="https://agi.sierra.games/" target="_blank" rel="noopener">
            agi.sierra.games
          </a>
          .
        </li>
        <li>
          <a href="https://web.archive.org/web/2026/http://www.agifans.com/" target="_blank" rel="noopener">
            The old site in the Internet Archive
          </a>
          : captures of agifans.com as it was, including the history, links and news pages.
        </li>
      </ul>

      <h2>What this site is now</h2>
      <p>
        The domain changed hands in 2026. {site.name} is a new, unrelated site about a different AGI, artificial general intelligence: an hourly
        feed of AI news with guides for newcomers. It has no connection with Lance Ewing, with Sierra or with the projects above, and it does not
        host any of the old site&apos;s files.
      </p>
      <p>
        If you are curious about the newer meaning of the letters, <Link href="/guides/what-is-agi">What is AGI?</Link> is a short introduction,
        and the <Link href="/">front page</Link> has today&apos;s news.
      </p>
    </TrustPage>
  );
}
