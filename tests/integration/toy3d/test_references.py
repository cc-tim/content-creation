"""The selected references render from the checkout and keep their motion contacts."""
import pytest

from toy3d.reference import _browser_bank, render_still
from toy3d.runtime import open_page

pytestmark = pytest.mark.integration

KEY_FRAMES = {
    "one-stop-below-the-ocean": 18.7,
    "koalas-chalk-door": 16.2,
    "bean-bots-tiny-umbrella": 20.8,
    "chair-takes-a-bow": 11.7,
    "paper-waterfall": 15.1,
}


def test_reference_assets_render_on_their_own():
    width, height = 384, 216
    with open_page(width, height) as page:
        ids = page.evaluate(
            "async () => [...(await import('/references/index.js')).references.keys()]"
        )
        assert set(ids) == set(KEY_FRAMES)
        for reference, time in KEY_FRAMES.items():
            assert render_still(page, reference, time, width, height).startswith(b"\x89PNG")


def test_reference_motion_contacts_survive_a_seek():
    with open_page(384, 216) as page:
        results = page.evaluate(
            """async (bank) => {
                const { createReference } = await import('/references/index.js');
                const cases = [
                    ['one-stop-below-the-ocean', 17.25, 'strapGripGap'],
                    ['chair-takes-a-bow', 10.8, 'casterHeight'],
                    ['paper-waterfall', 15.1, 'boardFootGap'],
                ];
                return cases.map(([id, time, name]) => {
                    const { step } = createReference(id, bank, 384, 216);
                    const initial = step.check(time).contact[name];
                    step.check(1);
                    return [initial, step.check(time).contact[name]];
                });
            }""",
            _browser_bank(),
        )
    for before, after in results:
        assert before == after
    assert results[0][0] < 0.05
    assert results[1][0] == 0.02
    assert results[2][0] < 1e-8
