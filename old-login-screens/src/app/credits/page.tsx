import { asset } from "@/lib/site";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Photo credits | Merit Group Inc.", "Photograph credits.", "/credits/");

export default function Page() {
  return (
    <PageShell page="credits">
<section className={"pagehead"}>
<div className={"wrap"}>
<h1>
{"Photograph credits"}
</h1>
<p className={"lead"}>
{"Licensed stand-in photographs from Wikimedia Commons and Unsplash, to be replaced with Merit Group's own."}
</p>
</div>
</section>
<section className={"band band--tight"}>
<div className={"wrap"}>
<ul className={"credits"}>
<li>
<img src={asset("/assets/img/photo-f147925165-960.webp")} alt={""} width={240} height={160} loading={"lazy"} />
<span>
<a href={"https://commons.wikimedia.org/wiki/File:A_group_of_scientists_working_in_a_laboratory_Esculab.jpg"}>
{"Esculab"}
</a>
<br />
<a href={"http://creativecommons.org/publicdomain/zero/1.0/deed.en"}>
{"CC0"}
</a>
{", via Wikimedia Commons"}
</span>
</li>
<li>
<img src={asset("/assets/img/photo-f197661-960.webp")} alt={""} width={240} height={160} loading={"lazy"} />
<span>
<a href={"https://commons.wikimedia.org/wiki/File:Cropscientist.jpg"}>
{"Scott Bauer, USDA ARS"}
</a>
<br />
<a href={"https://creativecommons.org/publicdomain/mark/1.0/"}>
{"Public domain"}
</a>
{", via Wikimedia Commons"}
</span>
</li>
<li>
<img src={asset("/assets/img/photo-f146465733-960.webp")} alt={""} width={240} height={160} loading={"lazy"} />
<span>
<a href={"https://commons.wikimedia.org/wiki/File:20232803-AMS-CCTC_FTCollins-RC-012_(52814881640).jpg"}>
{"U.S. Department of Agriculture"}
</a>
<br />
<a href={"https://creativecommons.org/publicdomain/mark/1.0/"}>
{"Public domain"}
</a>
{", via Wikimedia Commons"}
</span>
</li>
<li>
<img src={asset("/assets/img/photo-f189854780-960.webp")} alt={""} width={240} height={160} loading={"lazy"} />
<span>
<a href={"https://commons.wikimedia.org/wiki/File:U_S_Army_Corps_of_Engineers_Construction_Mission_in_Hungary_(9306288).jpg"}>
{"U.S. Army photo by Christopher Gardner"}
</a>
<br />
<a href={"https://creativecommons.org/publicdomain/mark/1.0/"}>
{"Public domain"}
</a>
{", via Wikimedia Commons"}
</span>
</li>
<li>
<img src={asset("/assets/img/photo-f102345379-960.webp")} alt={""} width={240} height={160} loading={"lazy"} />
<span>
<a href={"https://commons.wikimedia.org/wiki/File:Pexels-luis-gomes-546819.jpg"}>
{"luis gomes"}
</a>
<br />
<a href={"http://creativecommons.org/publicdomain/zero/1.0/deed.en"}>
{"CC0"}
</a>
{", via Wikimedia Commons"}
</span>
</li>
<li>
<img src={asset("/assets/img/about-team.webp")} alt={""} width={240} height={160} loading={"lazy"} />
<span>
<a href={"https://unsplash.com/photos/diverse-team-collaborating-around-a-laptop-in-office-yd_RKGH_RH4"}>
{"Vitaly Gariev"}
</a>
<br />
<a href={"https://unsplash.com/license"}>
{"Unsplash License"}
</a>
{", via Unsplash"}
</span>
</li>
</ul>
</div>
</section>
    </PageShell>
  );
}
