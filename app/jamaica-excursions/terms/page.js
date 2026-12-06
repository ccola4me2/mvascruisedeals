import Link from "next/link";

const PATH = "/jamaica-excursions/terms/";

export const metadata = {
  title: "Important notice: booking with Chris Jamaica Tours",
  description:
    "Please read: Chris Jamaica Tours is an independent business, not affiliated with Brent Beasley or Cruises Tours and Travel. Excursions are arranged directly with Chris.",
  alternates: { canonical: PATH },
  robots: { index: false, follow: true },
};

export default function JamaicaTermsPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Jamaica excursions with Chris</p>
          <h1>Important: please read</h1>
        </div>
      </section>
      <section className="section">
        <div className="container jx-terms">
          <p>
            <b>You are booking with Chris, not with me.</b> Chris Jamaica Tours is a separate, independent business. Any
            excursion, tour or transportation you arrange through the Jamaica excursions page is arranged directly between you
            and Chris Jamaica Tours. Brent Beasley and Cruises Tours and Travel are not affiliated with Chris Jamaica Tours or
            its owner, guides, drivers or staff in any way, are not a party to your arrangement with them, and do not provide,
            operate, supervise or guarantee any excursion.
          </p>
          <p>
            Brent Beasley and Cruises Tours and Travel make no representation or warranty about the services, safety, schedules,
            prices or quality of anything Chris Jamaica Tours provides. By sending a request through the page you agree that you
            use these services at your own risk, and you release Brent Beasley and Cruises Tours and Travel, and their owners,
            employees and agents, from any claim, loss, injury, damage, delay or expense arising from or connected with any
            excursion, tour or transportation you arrange with Chris Jamaica Tours. Any questions, changes, payments,
            cancellations, refunds or complaints are between you and Chris Jamaica Tours.
          </p>
          <p>
            Excursions arranged with Chris are separate from your cruise booking and are not sold, run or guaranteed by
            Margaritaville at Sea or any cruise line. Your ship sails on its own schedule and will not wait for you, so plan to
            be back well before all-aboard time. Reviews on the page are quoted from Chris Jamaica Tours&apos; public Facebook
            page and are the opinions of those guests. Your request is sent to Chris, with a copy to Brent Beasley, and is used
            only to arrange your excursion.
          </p>
          <p className="jx-terms-fine">
            The Jamaica excursions page is not affiliated with or endorsed by Margaritaville at Sea or any cruise line. Brent
            Beasley, Cruises Tours and Travel, FL Seller of Travel #ST150140.
          </p>
          <p>
            <Link href="/jamaica-excursions/#request" className="btn btn-primary">
              Back to the request form
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
