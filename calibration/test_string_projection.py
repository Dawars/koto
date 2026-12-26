"""Small controlled views where the truth under a hand is known."""
import unittest
import numpy as np
from string_projection import grid, compare_strings


def view(reverse=False, wrong=False):
    # A perspective fan on either side of the player's hand. No line
    # segments at all for the two strings underneath the hand.
    lines = []
    center = np.array([240., 160.])
    def at(k,x):
        return [240+x,160+(k-6)*(7.+.008*x)+.03*x]
    for k in range(13):
        if k not in (4,8):
            for x in (-97,34):
                lines.append([*at(k,x),*at(k,x+59),40])
    path = []
    targets = []
    hits = []
    for i,k in enumerate([2,4,6,8,10]):
        path.append([at(k,5*i)]*3)
        hits.append([.1*i,'test',0])
        target = 12-k if reverse else k
        targets.append([target if not wrong or i!=1 else 12])
    shot = dict(t=.2,segments=lines,seed=2,times=[h[0] for h in hits],
                hands=[dict(confidence=[90]*3,width=34,path=[path[0]]+path)])
    return shot,dict(hits=hits,targets=targets),center


class Projection(unittest.TestCase):
    def test_occlusion(self):
        for mirror in (False,True):
            shot,data,_ = view(mirror)
            result = compare_strings([shot,shot],data)
            self.assertEqual(result['projected'],5)
            self.assertEqual(result['same'],5)

    def test_wrong_string(self):
        shot,data,_ = view(wrong=True)
        result = compare_strings([shot],data)
        self.assertGreater(result['projected'],result['within_one'])

    def test_sparse(self):
        shot,_,center = view()
        self.assertIsNone(grid(shot['segments'][:8],center,34))

    def test_ambiguous(self):
        shot,data,_ = view()
        data['targets'] = [[7]]*5
        self.assertEqual(compare_strings([shot],data)['projected'],0)


if __name__ == '__main__':
    unittest.main()
